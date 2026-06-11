import { Router, Request, Response } from 'express';
import { db } from '../lib/db.js';

const router = Router();

// Get unified landing page data
router.get('/data', async (req: Request, res: Response): Promise<any> => {
  try {
    const [settings, founders, services, projects, testimonials] = await Promise.all([
      db.siteSettings.findUnique({ where: { id: 'global' } }),
      db.founder.findMany({ orderBy: { displayOrder: 'asc' } }),
      db.service.findMany({ orderBy: { displayOrder: 'asc' } }),
      db.project.findMany({ where: { visible: true }, orderBy: { createdAt: 'desc' } }),
      db.testimonial.findMany({ where: { approved: true }, orderBy: { createdAt: 'desc' } }),
    ]);

    return res.json({
      settings: settings || {
        heroTitle: 'We Build AI-Powered Software That Works in the Real World',
        heroSub: 'DeepStack Technologies is a software engineering and AI solutions company. We design, build, and scale SaaS products, business websites, automation systems, and intelligent applications — from prototype to production.',
        aboutStory: 'DeepStack Technologies was founded by five engineers and designers who saw a gap in how AI and software services were being delivered to growing businesses — either overpriced agencies with slow turnaround, or freelancers with no system. We built the alternative: a focused team that ships production-grade software with the discipline of a product company and the agility of a startup.',
        aboutPhilosophy: "We don't just write code — we architect systems",
        availabilityOpen: true,
        availabilityBadge: "We're open to new projects",
      },
      founders,
      services,
      projects,
      testimonials,
    });
  } catch (error) {
    console.error('Failed to get public data:', error);
    return res.status(500).json({ error: 'Failed to retrieve site data' });
  }
});

// Get case study by slug
router.get('/projects/:slug', async (req: Request, res: Response): Promise<any> => {
  const { slug } = req.params;

  try {
    const project = await db.project.findUnique({
      where: { slug },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    return res.json(project);
  } catch (error) {
    console.error('Failed to get project detail:', error);
    return res.status(500).json({ error: 'Failed to retrieve project detail' });
  }
});

export default router;
