import { Router, Request, Response } from 'express';
import { db } from '../lib/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req: Request, res: Response) => {
  try {
    const founders = await db.founder.findMany({
      orderBy: { displayOrder: 'asc' },
    });
    return res.json(founders);
  } catch (error) {
    console.error('Failed to get founders:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch founders' });
  }
});

router.put('/:id', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  const data = req.body;

  try {
    const founder = await db.founder.update({
      where: { id },
      data: {
        name: data.name,
        title: data.title,
        oneLiner: data.oneLiner,
        skills: data.skills,
        linkedin: data.linkedin || null,
        github: data.github || null,
        imagePath: data.imagePath || null,
        yearsTogether: data.yearsTogether,
        displayOrder: parseInt(data.displayOrder, 10) || 0,
      },
    });
    return res.json({ success: true, founder });
  } catch (error) {
    console.error('Failed to update founder:', error);
    return res.status(500).json({ success: false, error: 'Failed to update founder profile' });
  }
});

router.post('/', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const data = req.body;

  try {
    const founder = await db.founder.create({
      data: {
        name: data.name,
        title: data.title,
        oneLiner: data.oneLiner,
        skills: data.skills,
        linkedin: data.linkedin || null,
        github: data.github || null,
        imagePath: data.imagePath || null,
        yearsTogether: data.yearsTogether,
        displayOrder: parseInt(data.displayOrder, 10) || 0,
      },
    });
    return res.json({ success: true, founder });
  } catch (error) {
    console.error('Failed to create founder:', error);
    return res.status(500).json({ success: false, error: 'Failed to create founder profile' });
  }
});

router.delete('/:id', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;

  try {
    await db.founder.delete({
      where: { id },
    });
    return res.json({ success: true });
  } catch (error) {
    console.error('Failed to delete founder:', error);
    return res.status(500).json({ success: false, error: 'Failed to delete founder profile' });
  }
});

export default router;
