import { Router, Request, Response } from 'express';
import { db } from '../lib/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// Admin Project Operations
router.get('/', requireAuth, async (req: Request, res: Response) => {
  try {
    const projects = await db.project.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return res.json(projects);
  } catch (error) {
    console.error('Failed to get projects:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch projects' });
  }
});

router.post('/', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const data = req.body;

  try {
    const project = await db.project.create({
      data: {
        name: data.name,
        slug: data.slug,
        tagline: data.tagline,
        status: data.status,
        tech: data.tech,
        role: data.role,
        category: data.category,
        impact: data.impact || null,
        challenge: data.challenge || null,
        solution: data.solution || null,
        architecture: data.architecture ? JSON.stringify(data.architecture) : null,
        timeline: data.timeline || null,
        clientInfo: data.clientInfo || null,
        featured: data.featured ?? false,
        visible: data.visible ?? true,
        imagePath: data.imagePath || null,
      },
    });
    return res.json({ success: true, project });
  } catch (error: any) {
    console.error('Failed to create project:', error);
    if (error.code === 'P2002') {
      return res.status(400).json({ success: false, error: 'A project with this slug already exists.' });
    }
    return res.status(500).json({ success: false, error: 'Failed to create project' });
  }
});

router.put('/:id', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  const data = req.body;

  try {
    const project = await db.project.update({
      where: { id },
      data: {
        name: data.name,
        slug: data.slug,
        tagline: data.tagline,
        status: data.status,
        tech: data.tech,
        role: data.role,
        category: data.category,
        impact: data.impact || null,
        challenge: data.challenge || null,
        solution: data.solution || null,
        architecture: data.architecture ? JSON.stringify(data.architecture) : null,
        timeline: data.timeline || null,
        clientInfo: data.clientInfo || null,
        featured: data.featured ?? false,
        visible: data.visible ?? true,
        imagePath: data.imagePath || null,
      },
    });
    return res.json({ success: true, project });
  } catch (error: any) {
    console.error('Failed to update project:', error);
    if (error.code === 'P2002') {
      return res.status(400).json({ success: false, error: 'A project with this slug already exists.' });
    }
    return res.status(500).json({ success: false, error: 'Failed to update project' });
  }
});

router.delete('/:id', requireAuth, async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await db.project.delete({
      where: { id },
    });
    return res.json({ success: true });
  } catch (error) {
    console.error('Failed to delete project:', error);
    return res.status(500).json({ success: false, error: 'Failed to delete project' });
  }
});

export default router;
