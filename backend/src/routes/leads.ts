import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { db } from '../lib/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  company: z.string().optional(),
  interest: z.string().min(1, { message: "Please select an area of interest" }),
  budget: z.string().min(1, { message: "Please select a budget range" }),
  message: z.string().min(50, { message: "Please describe your project in at least 50 characters" }),
});

// Public submission route
router.post('/submit', async (req: Request, res: Response): Promise<any> => {
  const result = contactSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      success: false,
      errors: result.error.flatten().fieldErrors,
    });
  }

  const data = result.data;

  try {
    const lead = await db.lead.create({
      data: {
        name: data.name,
        email: data.email,
        company: data.company || null,
        interest: data.interest,
        budget: data.budget,
        message: data.message,
        status: 'NEW',
      },
    });

    // Simulate server-side email dispatch latency
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Log simulated email dispatch to stdout
    console.log("\n📬 [EMAIL DISPATCHED & PERSISTED]");
    console.log("Lead ID: " + lead.id);
    console.log("To: hello@deepstack.tech");
    console.log("Subject: New Project Inquiry from " + data.name);
    console.log("Content:");
    console.log("  - Name: " + data.name);
    console.log("  - Email: " + data.email);
    console.log("  - Company: " + (data.company || "Not Specified"));
    console.log("  - Service Interest: " + data.interest);
    console.log("  - Budget Range: " + data.budget);
    console.log("  - Message: " + data.message);
    console.log("------------------------------------------\n");

    return res.json({ success: true });
  } catch (error) {
    console.error('Failed to submit contact form:', error);
    return res.status(500).json({
      success: false,
      errors: {
        message: ['An unexpected error occurred while saving the lead. Please try again.']
      }
    });
  }
});

// Admin routes (require authentication)
router.get('/', requireAuth, async (req: Request, res: Response) => {
  try {
    const leads = await db.lead.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return res.json(leads);
  } catch (error) {
    console.error('Failed to fetch leads:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch leads' });
  }
});

router.patch('/:id/status', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ success: false, error: 'Status is required' });
  }

  try {
    await db.lead.update({
      where: { id },
      data: { status },
    });
    return res.json({ success: true });
  } catch (error) {
    console.error('Failed to update lead status:', error);
    return res.status(500).json({ success: false, error: 'Failed to update status' });
  }
});

router.patch('/:id/notes', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  const { notes } = req.body;

  try {
    await db.lead.update({
      where: { id },
      data: { notes },
    });
    return res.json({ success: true });
  } catch (error) {
    console.error('Failed to update lead notes:', error);
    return res.status(500).json({ success: false, error: 'Failed to update notes' });
  }
});

router.delete('/:id', requireAuth, async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await db.lead.delete({
      where: { id },
    });
    return res.json({ success: true });
  } catch (error) {
    console.error('Failed to delete lead:', error);
    return res.status(500).json({ success: false, error: 'Failed to delete lead' });
  }
});

export default router;
