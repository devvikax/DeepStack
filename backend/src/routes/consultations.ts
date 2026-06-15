import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { db } from '../lib/db.js';
import { requireAuth } from '../middleware/auth.js';
import { 
  sendEmail, 
  resendEmailLog, 
  generateRequestReceivedTemplate, 
  generateAdminNotificationTemplate, 
  generateMeetingApprovedTemplate, 
  generateMeetingRejectedTemplate 
} from '../services/emailService.js';

const router = Router();

// Validation Schemas
const bookingSchema = z.object({
  slotId: z.string().uuid(),
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1, { message: "Please select a service" }),
  budget: z.string().optional(),
  description: z.string().min(10, { message: "Please describe your project in at least 10 characters" }),
});

const slotSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Date must be in YYYY-MM-DD format" }),
  timeSlot: z.string().min(1, { message: "Time slot is required" }),
});

const bulkSlotSchema = z.object({
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Start date must be in YYYY-MM-DD format" }),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { message: "End date must be in YYYY-MM-DD format" }),
  daysOfWeek: z.array(z.number().min(0).max(6)), // 0 = Sunday, 1 = Monday, etc.
  timeSlots: z.array(z.string()), // Array of "10:00 AM - 10:30 AM" etc.
});

const blockedDateSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Date must be in YYYY-MM-DD format" }),
  reason: z.string().optional(),
  isHoliday: z.boolean().default(false),
});

// ==========================================
// PUBLIC ROUTES
// ==========================================

// 1. Get available slots
router.get('/public/slots', async (req: Request, res: Response): Promise<any> => {
  try {
    const todayStr = new Date().toISOString().split('T')[0];

    // Find all blocked dates
    const blockedDates = await db.blockedDate.findMany();
    const blockedDateSet = new Set(blockedDates.map(b => b.date));

    // Get all unbooked, enabled slots from today onwards
    const slots = await db.bookingSlot.findMany({
      where: {
        date: { gte: todayStr },
        isBooked: false,
        isDisabled: false,
      },
      orderBy: [
        { date: 'asc' },
        { timeSlot: 'asc' }
      ]
    });

    // Filter out slots that land on blocked dates
    const availableSlots = slots.filter(slot => !blockedDateSet.has(slot.date));

    return res.json(availableSlots);
  } catch (error) {
    console.error('Failed to get public slots:', error);
    return res.status(500).json({ success: false, error: 'Failed to retrieve available slots' });
  }
});

// 2. Get blocked dates & holidays
router.get('/public/blocked-dates', async (req: Request, res: Response): Promise<any> => {
  try {
    const todayStr = new Date().toISOString().split('T')[0];
    const blockedDates = await db.blockedDate.findMany({
      where: {
        date: { gte: todayStr }
      },
      orderBy: { date: 'asc' }
    });
    return res.json(blockedDates);
  } catch (error) {
    console.error('Failed to get public blocked dates:', error);
    return res.status(500).json({ success: false, error: 'Failed to retrieve blocked dates' });
  }
});

// 3. Book a meeting (Public submission with transaction check & lead scoring)
router.post('/public/book', async (req: Request, res: Response): Promise<any> => {
  const result = bookingSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      success: false,
      errors: result.error.flatten().fieldErrors,
    });
  }

  const data = result.data;

  try {
    // Execute booking within a transaction to ensure slot locking and avoid race conditions
    const consultation = await db.$transaction(async (tx) => {
      // 1. Fetch the slot and check availability
      const slot = await tx.bookingSlot.findUnique({
        where: { id: data.slotId }
      });

      if (!slot) {
        throw new Error('SLOT_NOT_FOUND');
      }
      if (slot.isBooked || slot.isDisabled) {
        throw new Error('SLOT_NOT_AVAILABLE');
      }

      // 2. Check if date is blocked
      const isBlocked = await tx.blockedDate.findUnique({
        where: { date: slot.date }
      });
      if (isBlocked) {
        throw new Error('DATE_BLOCKED');
      }

      // 3. Generate reference ID (DST-YYYY-XXXX)
      const currentYear = new Date().getFullYear();
      const yearStr = currentYear.toString();
      const count = await tx.consultation.count({
        where: {
          referenceId: {
            startsWith: `DST-${yearStr}-`
          }
        }
      });
      const sequenceNumber = (count + 1).toString().padStart(4, '0');
      const referenceId = `DST-${yearStr}-${sequenceNumber}`;

      // 4. Calculate Lead Score & Priority
      // Scoring rules:
      // SaaS Product or AI Integration: +25
      // Enterprise Requirement (i.e. Company is not empty or Budget is above 1L): +20
      // Budget Above ₹1,00,000 (i.e. not '<₹80K'): +30
      // Website Development: +10
      let leadScore = 0;
      const serviceLower = data.service.toLowerCase();
      if (serviceLower.includes('saas') || serviceLower.includes('ai')) {
        leadScore += 25;
      } else if (serviceLower.includes('website') || serviceLower.includes('commerce')) {
        leadScore += 10;
      }

      if (data.company && data.company.trim().length > 0) {
        leadScore += 20;
      }

      if (data.budget && data.budget !== '<₹80K') {
        leadScore += 30;
        // Count as enterprise budget for the +20 rule if not already applied by company
        if (!data.company || data.company.trim().length === 0) {
          leadScore += 20;
        }
      }

      let priority = 'Low';
      if (leadScore >= 50) {
        priority = 'High';
      } else if (leadScore >= 25) {
        priority = 'Medium';
      }

      // 5. Create Consultation & Lock Slot
      const newConsultation = await tx.consultation.create({
        data: {
          referenceId,
          slotId: data.slotId,
          name: data.name,
          email: data.email,
          phone: data.phone || null,
          company: data.company || null,
          service: data.service,
          budget: data.budget || null,
          description: data.description,
          status: 'Pending',
          leadScore,
          priority,
        },
        include: {
          slot: true
        }
      });

      // Update slot to locked (booked)
      await tx.bookingSlot.update({
        where: { id: data.slotId },
        data: { isBooked: true }
      });

      return newConsultation;
    });

    // 6. Dispatch emails in background to avoid blocking user response
    (async () => {
      try {
        const clientHtml = generateRequestReceivedTemplate(consultation);
        await sendEmail({
          to: consultation.email,
          subject: `We've received your consultation request [Ref: ${consultation.referenceId}]`,
          body: clientHtml,
          emailType: 'REQUEST_RECEIVED',
          consultationId: consultation.id
        });

        const adminHtml = generateAdminNotificationTemplate(consultation);
        const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || 'hello@deepstack.tech';
        await sendEmail({
          to: adminEmail,
          subject: `[New Lead] ${consultation.name} - ${consultation.priority} Priority [Ref: ${consultation.referenceId}]`,
          body: adminHtml,
          emailType: 'ADMIN_NOTIFICATION',
          consultationId: consultation.id
        });
      } catch (err) {
        console.error('Failed to send auto emails on booking:', err);
      }
    })();

    return res.json({
      success: true,
      referenceId: consultation.referenceId,
      consultation
    });

  } catch (error: any) {
    console.error('Failed to book meeting:', error);

    if (error.message === 'SLOT_NOT_FOUND') {
      return res.status(404).json({ success: false, error: 'The selected slot was not found.' });
    }
    if (error.message === 'SLOT_NOT_AVAILABLE') {
      return res.status(409).json({ success: false, error: 'This time slot has already been booked by someone else.' });
    }
    if (error.message === 'DATE_BLOCKED') {
      return res.status(409).json({ success: false, error: 'The selected date is currently blocked.' });
    }

    return res.status(500).json({
      success: false,
      error: 'An unexpected error occurred. Please try again.'
    });
  }
});

// ==========================================
// ADMIN ROUTES (Protected)
// ==========================================

// 1. Get all slots
router.get('/slots', requireAuth, async (req: Request, res: Response): Promise<any> => {
  try {
    const slots = await db.bookingSlot.findMany({
      orderBy: [
        { date: 'desc' },
        { timeSlot: 'asc' }
      ],
      include: {
        consultation: true
      }
    });
    return res.json(slots);
  } catch (error) {
    console.error('Failed to get slots:', error);
    return res.status(500).json({ success: false, error: 'Failed to retrieve slots' });
  }
});

// 2. Add a single slot
router.post('/slots', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const result = slotSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ success: false, errors: result.error.flatten().fieldErrors });
  }

  const { date, timeSlot } = result.data;

  try {
    // Check if slot already exists
    const existing = await db.bookingSlot.findFirst({
      where: { date, timeSlot }
    });

    if (existing) {
      return res.status(409).json({ success: false, error: 'A slot already exists at this date and time.' });
    }

    const slot = await db.bookingSlot.create({
      data: { date, timeSlot }
    });

    return res.json({ success: true, slot });
  } catch (error) {
    console.error('Failed to create slot:', error);
    return res.status(500).json({ success: false, error: 'Failed to create slot' });
  }
});

// 3. Bulk generate slots
router.post('/slots/bulk', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const result = bulkSlotSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ success: false, errors: result.error.flatten().fieldErrors });
  }

  const { startDate, endDate, daysOfWeek, timeSlots } = result.data;

  try {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const slotsToCreate: { date: string; timeSlot: string }[] = [];

    // Loop through dates
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const dayOfWeek = d.getDay(); // 0 = Sunday, 1 = Monday, etc.
      if (daysOfWeek.includes(dayOfWeek)) {
        const dateStr = d.toISOString().split('T')[0];
        
        for (const ts of timeSlots) {
          slotsToCreate.push({
            date: dateStr,
            timeSlot: ts
          });
        }
      }
    }

    if (slotsToCreate.length === 0) {
      return res.status(400).json({ success: false, error: 'No dates matched the filter criteria.' });
    }

    // Filter out existing slots to avoid duplicates
    // Using a batch query or checking on-the-fly
    const existingSlots = await db.bookingSlot.findMany({
      where: {
        date: { gte: startDate, lte: endDate }
      }
    });

    const existingSet = new Set(existingSlots.map(s => `${s.date}_${s.timeSlot}`));
    const finalSlots = slotsToCreate.filter(s => !existingSet.has(`${s.date}_${s.timeSlot}`));

    if (finalSlots.length === 0) {
      return res.json({ success: true, count: 0, message: 'All slots already existed.' });
    }

    const created = await db.bookingSlot.createMany({
      data: finalSlots
    });

    return res.json({ success: true, count: created.count });
  } catch (error) {
    console.error('Failed to bulk generate slots:', error);
    return res.status(500).json({ success: false, error: 'Failed to bulk generate slots' });
  }
});

// 4. Edit a slot (toggle disabled / change time text)
router.patch('/slots/:id', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  const { timeSlot, isDisabled } = req.body;

  try {
    const updated = await db.bookingSlot.update({
      where: { id: id as string },
      data: {
        ...(timeSlot !== undefined && { timeSlot }),
        ...(isDisabled !== undefined && { isDisabled })
      }
    });
    return res.json({ success: true, slot: updated });
  } catch (error) {
    console.error('Failed to update slot:', error);
    return res.status(500).json({ success: false, error: 'Failed to update slot' });
  }
});

// 5. Delete a slot
router.delete('/slots/:id', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;

  try {
    await db.bookingSlot.delete({
      where: { id: id as string }
    });
    return res.json({ success: true });
  } catch (error) {
    console.error('Failed to delete slot:', error);
    return res.status(500).json({ success: false, error: 'Failed to delete slot' });
  }
});

// 6. Get all blocked dates
router.get('/blocked-dates', requireAuth, async (req: Request, res: Response): Promise<any> => {
  try {
    const blocked = await db.blockedDate.findMany({
      orderBy: { date: 'asc' }
    });
    return res.json(blocked);
  } catch (error) {
    console.error('Failed to get blocked dates:', error);
    return res.status(500).json({ success: false, error: 'Failed to retrieve blocked dates' });
  }
});

// 7. Block a date
router.post('/blocked-dates', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const result = blockedDateSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ success: false, errors: result.error.flatten().fieldErrors });
  }

  const { date, reason, isHoliday } = result.data;

  try {
    const blocked = await db.blockedDate.upsert({
      where: { date },
      update: { reason, isHoliday },
      create: { date, reason, isHoliday }
    });

    return res.json({ success: true, blocked });
  } catch (error) {
    console.error('Failed to block date:', error);
    return res.status(500).json({ success: false, error: 'Failed to block date' });
  }
});

// 8. Unblock a date
router.delete('/blocked-dates/:id', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;

  try {
    await db.blockedDate.delete({
      where: { id: id as string }
    });
    return res.json({ success: true });
  } catch (error) {
    console.error('Failed to unblock date:', error);
    return res.status(500).json({ success: false, error: 'Failed to unblock date' });
  }
});

// 9. Get all consultations
router.get('/', requireAuth, async (req: Request, res: Response): Promise<any> => {
  try {
    const consultations = await db.consultation.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        slot: true
      }
    });
    return res.json(consultations);
  } catch (error) {
    console.error('Failed to get consultations:', error);
    return res.status(500).json({ success: false, error: 'Failed to retrieve consultations' });
  }
});

// 10. Update consultation status (and details if approved)
router.patch('/:id/status', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  const { status, meetLink, duration, internalNotes } = req.body;

  const validStatuses = ["Pending", "Approved", "Rejected", "Scheduled", "Completed", "Cancelled"];
  if (!status || !validStatuses.includes(status)) {
    return res.status(400).json({ success: false, error: 'Invalid or missing status' });
  }

  try {
    // Fetch consultation details first
    const consultation = await db.consultation.findUnique({
      where: { id: id as string },
      include: { slot: true }
    });

    if (!consultation) {
      return res.status(404).json({ success: false, error: 'Consultation not found' });
    }

    // Determine booking slot update
    // If status is "Rejected" or "Cancelled", free up the slot so others can book
    const shouldFreeSlot = status === 'Rejected' || status === 'Cancelled';

    const updated = await db.$transaction(async (tx) => {
      const updatedConsultation = await tx.consultation.update({
        where: { id: id as string },
        data: {
          status,
          ...(meetLink !== undefined && { meetLink }),
          ...(duration !== undefined && { duration }),
          ...(internalNotes !== undefined && { internalNotes }),
        },
        include: {
          slot: true
        }
      });

      if (shouldFreeSlot) {
        await tx.bookingSlot.update({
          where: { id: consultation.slotId },
          data: { isBooked: false }
        });
      } else if (status === 'Approved' || status === 'Scheduled') {
        // Ensure the slot remains locked
        await tx.bookingSlot.update({
          where: { id: consultation.slotId },
          data: { isBooked: true }
        });
      }

      return updatedConsultation;
    });

    // Email dispatch on status transition
    if (status === 'Approved' || status === 'Scheduled') {
      const approvedHtml = generateMeetingApprovedTemplate(updated);
      sendEmail({
        to: updated.email,
        subject: `Confirmed: DeepStack Consultation [Ref: ${updated.referenceId}]`,
        body: approvedHtml,
        emailType: 'MEETING_APPROVED',
        consultationId: updated.id
      }).catch(err => console.error('Failed to send approved email:', err));
    } else if (status === 'Rejected') {
      const rejectedHtml = generateMeetingRejectedTemplate(updated);
      sendEmail({
        to: updated.email,
        subject: `Update on your DeepStack Consultation request [Ref: ${updated.referenceId}]`,
        body: rejectedHtml,
        emailType: 'MEETING_REJECTED',
        consultationId: updated.id
      }).catch(err => console.error('Failed to send rejected email:', err));
    }

    return res.json({ success: true, consultation: updated });
  } catch (error) {
    console.error('Failed to update consultation status:', error);
    return res.status(500).json({ success: false, error: 'Failed to update status' });
  }
});

// GET /email-logs (Admin only)
router.get('/email-logs', requireAuth, async (req: Request, res: Response): Promise<any> => {
  try {
    const logs = await db.emailLog.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        consultation: true
      }
    });
    return res.json(logs);
  } catch (error) {
    console.error('Failed to get email logs:', error);
    return res.status(500).json({ success: false, error: 'Failed to retrieve email logs' });
  }
});

// POST /email-logs/:id/resend (Admin only)
router.post('/email-logs/:id/resend', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  try {
    const result = await resendEmailLog(id as string);
    if (result.success) {
      return res.json({ success: true });
    } else {
      return res.status(500).json({ success: false, error: result.error });
    }
  } catch (error: any) {
    console.error('Failed to resend email:', error);
    return res.status(500).json({ success: false, error: error.message || 'Failed to resend email' });
  }
});

// 11. Consultation Analytics
router.get('/analytics', requireAuth, async (req: Request, res: Response): Promise<any> => {
  try {
    const [
      total, pending, approved, scheduled, completed, rejected, cancelled,
      totalSent, totalFailed, totalPending
    ] = await Promise.all([
      db.consultation.count(),
      db.consultation.count({ where: { status: 'Pending' } }),
      db.consultation.count({ where: { status: 'Approved' } }),
      db.consultation.count({ where: { status: 'Scheduled' } }),
      db.consultation.count({ where: { status: 'Completed' } }),
      db.consultation.count({ where: { status: 'Rejected' } }),
      db.consultation.count({ where: { status: 'Cancelled' } }),
      db.emailLog.count({ where: { status: 'Sent' } }),
      db.emailLog.count({ where: { status: 'Failed' } }),
      db.emailLog.count({ where: { status: 'Pending' } })
    ]);

    const activeBookingsCount = approved + scheduled + completed;
    const conversionRate = total > 0 ? Math.round((activeBookingsCount / total) * 100) : 0;

    const emailAttempts = totalSent + totalFailed;
    const deliverySuccessRate = emailAttempts > 0 ? Math.round((totalSent / emailAttempts) * 100) : 0;

    return res.json({
      total,
      pending,
      approved,
      scheduled,
      completed,
      rejected,
      cancelled,
      conversionRate,
      totalEmailsSent: totalSent,
      failedDeliveries: totalFailed,
      pendingDeliveries: totalPending,
      deliverySuccessRate
    });
  } catch (error) {
    console.error('Failed to calculate analytics:', error);
    return res.status(500).json({ success: false, error: 'Failed to retrieve analytics' });
  }
});

export default router;
