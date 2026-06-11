import { Router, Request, Response } from 'express';
import { db } from '../lib/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req: Request, res: Response) => {
  try {
    let settings = await db.siteSettings.findUnique({
      where: { id: 'global' },
    });
    if (!settings) {
      settings = await db.siteSettings.create({
        data: {
          id: 'global',
          heroTitle: 'We Build AI-Powered Software That Works in the Real World',
          heroSub: 'DeepStack Technologies is a software engineering and AI solutions company. We design, build, and scale SaaS products, business websites, automation systems, and intelligent applications — from prototype to production.',
          aboutStory: 'DeepStack Technologies was founded by five engineers and designers who saw a gap in how AI and software services were being delivered to growing businesses — either overpriced agencies with slow turnaround, or freelancers with no system. We built the alternative: a focused team that ships production-grade software with the discipline of a product company and the agility of a startup.',
          aboutPhilosophy: "We don't just write code — we architect systems",
          contactEmail: 'hello@deepstack.tech',
          contactResponse: 'We respond within 24 hours on business days',
          calendlyUrl: 'https://calendly.com/deepstack-tech/consult',
          availabilityOpen: true,
          availabilityBadge: "We're open to new projects",
        },
      });
    }
    return res.json(settings);
  } catch (error) {
    console.error('Failed to get settings:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch settings' });
  }
});

router.put('/', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const data = req.body;

  try {
    const settings = await db.siteSettings.update({
      where: { id: 'global' },
      data: {
        heroTitle: data.heroTitle || null,
        heroSub: data.heroSub || null,
        aboutStory: data.aboutStory || null,
        aboutPhilosophy: data.aboutPhilosophy || null,
        contactEmail: data.contactEmail || null,
        contactResponse: data.contactResponse || null,
        calendlyUrl: data.calendlyUrl || null,
        availabilityOpen: !!data.availabilityOpen,
        availabilityBadge: data.availabilityBadge || null,
      },
    });
    return res.json({ success: true, settings });
  } catch (error) {
    console.error('Failed to update settings:', error);
    return res.status(500).json({ success: false, error: 'Failed to update global settings' });
  }
});

export default router;
