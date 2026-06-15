import { Resend } from 'resend';
import { db } from '../lib/db.js';

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const EMAIL_SENDER = process.env.EMAIL_SENDER || 'DeepStack Technologies <onboarding@resend.dev>';
const ADMIN_NOTIFICATION_EMAIL = process.env.ADMIN_NOTIFICATION_EMAIL || 'hello@deepstack.tech';

if (!RESEND_API_KEY) {
  console.warn("\n⚠️  [WARN] RESEND_API_KEY is not defined in the environment. Transactional emails will fail to send and will be logged as Failed in the database.\n");
}

const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

// Reusable styling tokens for HTML templates
const STYLES = {
  bg: '#030712',
  cardBg: '#0b0f19',
  border: 'rgba(255, 255, 255, 0.08)',
  accent: '#7c3aed',
  accentSecondary: '#6366f1',
  textPrimary: '#f3f4f6',
  textSecondary: '#9ca3af',
  fontFamily: 'system-ui, -apple-system, sans-serif',
};

// HTML base layout wrapper
function wrapInBaseLayout(title: string, bodyContent: string) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title}</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: ${STYLES.bg}; font-family: ${STYLES.fontFamily}; color: ${STYLES.textPrimary}; line-height: 1.6; font-size: 14px;">
        <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 40px auto; border-collapse: collapse; border: 1px solid ${STYLES.border}; border-radius: 16px; background-color: ${STYLES.cardBg}; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);">
          <!-- Header Banner -->
          <tr>
            <td style="padding: 30px; border-bottom: 1px solid ${STYLES.border}; background-color: rgba(124, 58, 237, 0.05); text-align: center;">
              <span style="font-size: 24px; font-weight: 800; letter-spacing: -0.5px; color: #ffffff;">
                Deep<span style="background: linear-gradient(to right, ${STYLES.accent}, ${STYLES.accentSecondary}); -webkit-background-clip: text; color: ${STYLES.accent};">Stack</span>
              </span>
              <div style="font-size: 10px; font-family: monospace; color: ${STYLES.textSecondary}; margin-top: 5px; text-transform: uppercase; letter-spacing: 2px;">
                AI & Software Engineering
              </div>
            </td>
          </tr>
          
          <!-- Content Body -->
          <tr>
            <td style="padding: 30px;">
              ${bodyContent}
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 30px; border-top: 1px solid ${STYLES.border}; background-color: rgba(255, 255, 255, 0.01); text-align: center;">
              <p style="margin: 0; font-size: 12px; color: ${STYLES.textSecondary};">
                This email was automatically dispatched by DeepStack Technologies.
              </p>
              <p style="margin: 6px 0 0 0; font-size: 11px; color: #6b7280; font-mono: monospace;">
                Bengaluru, Karnataka, India • hello@deepstack.tech
              </p>
              <div style="margin-top: 15px; border-top: 1px dashed ${STYLES.border}; padding-top: 15px; font-size: 10px; color: #4b5563;">
                CONFIDENTIALITY NOTICE: The contents of this email message and any attachments are intended solely for the addressee(s) and may contain confidential information. If you are not the intended recipient, please delete this message.
              </div>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}

// ==========================================
// EMAIL TEMPLATES CODE GENERATION
// ==========================================

export function generateRequestReceivedTemplate(c: any) {
  const friendlyDate = new Date(c.slot.date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const body = `
    <h2 style="margin-top: 0; font-size: 18px; font-weight: 700; color: #ffffff;">Consultation Request Received</h2>
    <p style="color: ${STYLES.textSecondary};">Hi ${c.name},</p>
    <p style="color: ${STYLES.textSecondary};">Thank you for scheduling a consultation request with DeepStack Technologies. We have successfully registered your details and locked your preferred time slot. Our engineering team is currently reviewing your project requirements.</p>
    
    <table border="0" cellpadding="10" cellspacing="0" width="100%" style="margin: 20px 0; border: 1px solid ${STYLES.border}; border-radius: 8px; font-size: 13px; color: ${STYLES.textSecondary};">
      <tr style="background-color: rgba(255, 255, 255, 0.02);">
        <td style="font-weight: bold; width: 40%; color: #ffffff;">Reference ID</td>
        <td style="font-family: monospace; font-weight: bold; color: ${STYLES.accent};">${c.referenceId}</td>
      </tr>
      <tr>
        <td style="font-weight: bold; color: #ffffff;">Requested Service</td>
        <td>${c.service}</td>
      </tr>
      <tr style="background-color: rgba(255, 255, 255, 0.02);">
        <td style="font-weight: bold; color: #ffffff;">Preferred Date</td>
        <td>${friendlyDate}</td>
      </tr>
      <tr>
        <td style="font-weight: bold; color: #ffffff;">Preferred Time</td>
        <td style="font-family: monospace;">${c.slot.timeSlot}</td>
      </tr>
      <tr style="background-color: rgba(255, 255, 255, 0.02);">
        <td style="font-weight: bold; color: #ffffff;">Budget Range</td>
        <td style="font-family: monospace;">${c.budget || 'Not Provided'}</td>
      </tr>
    </table>
    
    <div style="background-color: rgba(124, 58, 237, 0.05); border-left: 3px solid ${STYLES.accent}; padding: 15px; border-radius: 4px; margin-top: 20px;">
      <h4 style="margin: 0 0 5px 0; font-size: 13px; color: #ffffff;">What happens next?</h4>
      <p style="margin: 0; font-size: 12px; color: ${STYLES.textSecondary};">An administrator will review your project description. Upon approval, you will receive a secondary email containing the <strong>Google Meet link</strong> to connect. We usually respond in less than 12 hours.</p>
    </div>
  `;
  return wrapInBaseLayout(`DeepStack Consultation Request [Ref: ${c.referenceId}]`, body);
}

export function generateAdminNotificationTemplate(c: any) {
  const friendlyDate = new Date(c.slot.date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const body = `
    <h2 style="margin-top: 0; font-size: 18px; font-weight: 700; color: #ffffff; border-left: 4px solid ${STYLES.accent}; padding-left: 10px;">New Consultation Lead Received</h2>
    <p style="color: ${STYLES.textSecondary};">A new Google Meet consultation has been requested via the public booking portal.</p>
    
    <h3 style="font-size: 14px; font-weight: bold; color: #ffffff; margin-top: 25px;">Lead Qualifications</h3>
    <table border="0" cellpadding="8" cellspacing="0" width="100%" style="border: 1px solid ${STYLES.border}; border-radius: 8px; font-size: 12px; color: ${STYLES.textSecondary};">
      <tr style="background-color: rgba(255, 255, 255, 0.02);">
        <td style="font-weight: bold; width: 45%; color: #ffffff;">Lead Score</td>
        <td style="font-weight: bold; font-size: 14px; color: ${c.leadScore >= 50 ? '#ef4444' : c.leadScore >= 25 ? '#eab308' : '#3b82f6'};">${c.leadScore} Points</td>
      </tr>
      <tr>
        <td style="font-weight: bold; color: #ffffff;">Priority Level</td>
        <td>
          <span style="font-weight: bold; padding: 2px 8px; border-radius: 12px; border: 1px solid ${c.priority === 'High' ? 'rgba(239, 68, 68, 0.2)' : c.priority === 'Medium' ? 'rgba(234, 179, 8, 0.2)' : 'rgba(59, 130, 246, 0.2)'}; background-color: ${c.priority === 'High' ? 'rgba(239, 68, 68, 0.05)' : c.priority === 'Medium' ? 'rgba(234, 179, 8, 0.05)' : 'rgba(59, 130, 246, 0.05)'}; color: ${c.priority === 'High' ? '#ef4444' : c.priority === 'Medium' ? '#eab308' : '#3b82f6'};">
            ${c.priority}
          </span>
        </td>
      </tr>
      <tr style="background-color: rgba(255, 255, 255, 0.02);">
        <td style="font-weight: bold; color: #ffffff;">Reference ID</td>
        <td style="font-family: monospace; font-weight: bold;">${c.referenceId}</td>
      </tr>
    </table>

    <h3 style="font-size: 14px; font-weight: bold; color: #ffffff; margin-top: 25px;">Contact Information</h3>
    <table border="0" cellpadding="8" cellspacing="0" width="100%" style="border: 1px solid ${STYLES.border}; border-radius: 8px; font-size: 12px; color: ${STYLES.textSecondary};">
      <tr style="background-color: rgba(255, 255, 255, 0.02);">
        <td style="font-weight: bold; width: 45%; color: #ffffff;">Client Name</td>
        <td style="color: #ffffff;">${c.name}</td>
      </tr>
      <tr>
        <td style="font-weight: bold; color: #ffffff;">Email Address</td>
        <td style="font-family: monospace;">${c.email}</td>
      </tr>
      <tr style="background-color: rgba(255, 255, 255, 0.02);">
        <td style="font-weight: bold; color: #ffffff;">Phone Number</td>
        <td style="font-family: monospace;">${c.phone || 'Not Provided'}</td>
      </tr>
      <tr>
        <td style="font-weight: bold; color: #ffffff;">Company Name</td>
        <td>${c.company || 'Not Provided'}</td>
      </tr>
    </table>

    <h3 style="font-size: 14px; font-weight: bold; color: #ffffff; margin-top: 25px;">Meeting Scoping Details</h3>
    <table border="0" cellpadding="8" cellspacing="0" width="100%" style="border: 1px solid ${STYLES.border}; border-radius: 8px; font-size: 12px; color: ${STYLES.textSecondary};">
      <tr style="background-color: rgba(255, 255, 255, 0.02);">
        <td style="font-weight: bold; width: 45%; color: #ffffff;">Requested Service</td>
        <td>${c.service}</td>
      </tr>
      <tr>
        <td style="font-weight: bold; color: #ffffff;">Preferred Slot</td>
        <td>${friendlyDate} @ ${c.slot.timeSlot}</td>
      </tr>
      <tr style="background-color: rgba(255, 255, 255, 0.02);">
        <td style="font-weight: bold; color: #ffffff;">Proposed Budget</td>
        <td style="font-family: monospace;">${c.budget || 'Not Provided'}</td>
      </tr>
    </table>

    <h3 style="font-size: 14px; font-weight: bold; color: #ffffff; margin-top: 25px;">Project Description</h3>
    <div style="background-color: rgba(255, 255, 255, 0.01); border: 1px solid ${STYLES.border}; border-radius: 8px; padding: 15px; font-size: 12px; color: ${STYLES.textSecondary}; white-space: pre-wrap;">
      ${c.description}
    </div>

    <div style="margin-top: 25px; text-align: center;">
      <a href="http://localhost:3000/admin/consultations" style="display: inline-block; background: linear-gradient(to right, ${STYLES.accent}, ${STYLES.accentSecondary}); color: #ffffff; font-weight: bold; font-size: 12px; text-decoration: none; padding: 12px 25px; border-radius: 8px; box-shadow: 0 4px 6px rgba(124, 58, 237, 0.15);">
        Open Consultations Dashboard
      </a>
    </div>
  `;
  return wrapInBaseLayout(`New Consultation requested [Ref: ${c.referenceId}]`, body);
}

export function generateMeetingApprovedTemplate(c: any) {
  const friendlyDate = new Date(c.slot.date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const body = `
    <h2 style="margin-top: 0; font-size: 18px; font-weight: 700; color: #ffffff;">Consultation Scheduled & Confirmed</h2>
    <p style="color: ${STYLES.textSecondary};">Hi ${c.name},</p>
    <p style="color: ${STYLES.textSecondary};">We are pleased to inform you that your Google Meet consultation request has been <strong>approved and scheduled</strong>. Here are your verified meeting details:</p>
    
    <table border="0" cellpadding="10" cellspacing="0" width="100%" style="margin: 20px 0; border: 1px solid ${STYLES.border}; border-radius: 8px; font-size: 13px; color: ${STYLES.textSecondary};">
      <tr style="background-color: rgba(255, 255, 255, 0.02);">
        <td style="font-weight: bold; width: 40%; color: #ffffff;">Reference ID</td>
        <td style="font-family: monospace; font-weight: bold; color: ${STYLES.accent};">${c.referenceId}</td>
      </tr>
      <tr>
        <td style="font-weight: bold; color: #ffffff;">Scheduled Date</td>
        <td>${friendlyDate}</td>
      </tr>
      <tr style="background-color: rgba(255, 255, 255, 0.02);">
        <td style="font-weight: bold; color: #ffffff;">Time Slot</td>
        <td style="font-family: monospace;">${c.slot.timeSlot}</td>
      </tr>
      <tr>
        <td style="font-weight: bold; color: #ffffff;">Duration</td>
        <td>${c.duration || '30 minutes'}</td>
      </tr>
      <tr style="background-color: rgba(255, 255, 255, 0.02);">
        <td style="font-weight: bold; color: #ffffff;">Organizer</td>
        <td>DeepStack Engineering Team</td>
      </tr>
    </table>

    <div style="text-align: center; margin: 30px 0 20px 0;">
      <a href="${c.meetLink}" target="_blank" style="display: inline-block; background-color: #0f9d58; color: #ffffff; font-weight: bold; font-size: 13px; text-decoration: none; padding: 14px 30px; border-radius: 8px; box-shadow: 0 4px 6px rgba(15, 157, 88, 0.25);">
        🎥 Join Google Meet
      </a>
      <div style="font-size: 11px; font-family: monospace; color: ${STYLES.textSecondary}; margin-top: 8px;">
        Link: <a href="${c.meetLink}" style="color: ${STYLES.accentSecondary}; text-decoration: none;">${c.meetLink}</a>
      </div>
    </div>
    
    <div style="background-color: rgba(255, 255, 255, 0.01); border: 1px solid ${STYLES.border}; padding: 15px; border-radius: 8px; margin-top: 25px;">
      <h4 style="margin: 0 0 8px 0; font-size: 13px; color: #ffffff;">Preparation Instructions</h4>
      <ul style="margin: 0; padding-left: 20px; font-size: 12px; color: ${STYLES.textSecondary}; line-height: 1.6;">
        <li>Please ensure you have a working camera and microphone.</li>
        <li>Join the Google Meet link 2-3 minutes prior to the scheduled start time.</li>
        <li>If you have wireframes, specification sheets, or technical documents, please have them ready to share.</li>
        <li>If you need to reschedule, please notify us at least 6 hours in advance by replying to this email.</li>
      </ul>
    </div>
  `;
  return wrapInBaseLayout(`Confirmed: DeepStack Consultation [Ref: ${c.referenceId}]`, body);
}

export function generateMeetingRejectedTemplate(c: any) {
  const body = `
    <h2 style="margin-top: 0; font-size: 18px; font-weight: 700; color: #ffffff;">Update on your Consultation Request</h2>
    <p style="color: ${STYLES.textSecondary};">Hi ${c.name},</p>
    <p style="color: ${STYLES.textSecondary};">Thank you for expressing interest in partnering with DeepStack Technologies and requesting a technical consultation.</p>
    <p style="color: ${STYLES.textSecondary};">After reviewing the description of your project requirements, we regret to inform you that we are unable to accommodate your consultation request for this specific time slot at the moment. This can occur due to current project load, technical alignment mismatch, or administrative scheduling blocks.</p>
    
    <p style="color: ${STYLES.textSecondary};">We value your initiative and would be glad to explore alternative arrangements. If you would like to reschedule, please feel free to review other available slots on our portal or contact us directly at <a href="mailto:hello@deepstack.tech" style="color: ${STYLES.accent}; text-decoration: none; font-weight: bold;">hello@deepstack.tech</a> with a detailed overview of your timeline.</p>
    
    <p style="color: ${STYLES.textSecondary};">Thank you for your understanding.</p>
    <br>
    <p style="margin: 0; color: #ffffff; font-weight: bold;">Best regards,</p>
    <p style="margin: 5px 0 0 0; color: ${STYLES.textSecondary}; font-size: 13px;">The DeepStack Technologies Team</p>
  `;
  return wrapInBaseLayout(`Update on Consultation Request [Ref: ${c.referenceId}]`, body);
}

// ==========================================
// EMAIL SERVICE ACTIONS
// ==========================================

interface SendEmailInput {
  to: string;
  subject: string;
  body: string;
  emailType: string;
  consultationId?: string;
}

export async function sendEmail({ to, subject, body, emailType, consultationId }: SendEmailInput) {
  // 1. Log the email in database as Pending
  const emailLog = await db.emailLog.create({
    data: {
      emailType,
      recipient: to,
      subject,
      body,
      status: 'Pending',
      attempts: 1,
    }
  });

  // Link to consultation if provided
  if (consultationId) {
    await db.emailLog.update({
      where: { id: emailLog.id },
      data: { consultationId }
    });
  }

  // 2. Fail gracefully if API key is not configured
  if (!resend) {
    const errorMsg = 'RESEND_API_KEY environment variable is missing. Failed to send API request.';
    await db.emailLog.update({
      where: { id: emailLog.id },
      data: {
        status: 'Failed',
        errorDetails: errorMsg
      }
    });
    console.error(`\n❌ [EMAIL FAILED] Type: ${emailType} | Recipient: ${to} | Error: ${errorMsg}\n`);
    return { success: false, error: errorMsg, logId: emailLog.id };
  }

  // 3. Send using Resend SDK
  try {
    const response = await resend.emails.send({
      from: EMAIL_SENDER,
      to,
      subject,
      html: body
    });

    if (response.error) {
      throw new Error(response.error.message);
    }

    // 4. Update status to Sent
    await db.emailLog.update({
      where: { id: emailLog.id },
      data: {
        status: 'Sent',
        sentAt: new Date()
      }
    });

    console.log(`\n📬 [EMAIL SENT] Type: ${emailType} | Recipient: ${to} | Ref: ${response.data?.id || 'OK'}\n`);
    return { success: true, logId: emailLog.id };
  } catch (error: any) {
    const errorMsg = error.message || String(error);
    await db.emailLog.update({
      where: { id: emailLog.id },
      data: {
        status: 'Failed',
        errorDetails: errorMsg
      }
    });
    console.error(`\n❌ [EMAIL FAILED] Type: ${emailType} | Recipient: ${to} | Error: ${errorMsg}\n`);
    return { success: false, error: errorMsg, logId: emailLog.id };
  }
}

// Resend a specific email log manually or during retry
export async function resendEmailLog(logId: string) {
  const log = await db.emailLog.findUnique({
    where: { id: logId }
  });

  if (!log) {
    return { success: false, error: 'Email log not found.' };
  }

  // Increment attempts count
  const nextAttempt = log.attempts + 1;
  await db.emailLog.update({
    where: { id: logId },
    data: { attempts: nextAttempt }
  });

  if (!resend) {
    const errorMsg = 'RESEND_API_KEY environment variable is missing. Failed to send API request.';
    await db.emailLog.update({
      where: { id: logId },
      data: {
        status: 'Failed',
        errorDetails: errorMsg
      }
    });
    return { success: false, error: errorMsg };
  }

  try {
    const response = await resend.emails.send({
      from: EMAIL_SENDER,
      to: log.recipient,
      subject: log.subject,
      html: log.body
    });

    if (response.error) {
      throw new Error(response.error.message);
    }

    await db.emailLog.update({
      where: { id: logId },
      data: {
        status: 'Retried', // Mark as retried successfully (or we can mark as Sent)
        sentAt: new Date(),
        errorDetails: null // Clear previous errors
      }
    });

    // Also update to Sent to simplify statistics
    await db.emailLog.update({
      where: { id: logId },
      data: { status: 'Sent' }
    });

    console.log(`\n📬 [EMAIL RESENT SUCCESSFULLY] Log ID: ${logId} | Recipient: ${log.recipient}\n`);
    return { success: true };
  } catch (error: any) {
    const errorMsg = error.message || String(error);
    await db.emailLog.update({
      where: { id: logId },
      data: {
        status: 'Failed',
        errorDetails: errorMsg
      }
    });
    console.error(`\n❌ [EMAIL RESEND FAILED] Log ID: ${logId} | Recipient: ${log.recipient} | Error: ${errorMsg}\n`);
    return { success: false, error: errorMsg };
  }
}

// Background Retry Worker Logic
export async function retryFailedEmails() {
  console.log('🔄 [EMAIL RETRY WORKER] Scanning for failed email logs...');
  try {
    const failedLogs = await db.emailLog.findMany({
      where: {
        status: 'Failed',
        attempts: { lt: 3 } // Retry up to 3 times
      }
    });

    if (failedLogs.length === 0) {
      console.log('🔄 [EMAIL RETRY WORKER] No eligible failed email logs found.');
      return;
    }

    console.log(`🔄 [EMAIL RETRY WORKER] Found ${failedLogs.length} failed emails to retry.`);
    for (const log of failedLogs) {
      await resendEmailLog(log.id);
    }
  } catch (error) {
    console.error('❌ [EMAIL RETRY WORKER ERROR] Failed to execute retry check:', error);
  }
}

// Initialize Background Worker
export function startEmailRetryWorker() {
  // Run retry sweep immediately on start
  setTimeout(retryFailedEmails, 5000);

  // Check every 5 minutes (300000ms)
  setInterval(retryFailedEmails, 300000);
  console.log('🚀 [EMAIL RETRY WORKER] Background retry worker initiated (interval: 5m).');
}
