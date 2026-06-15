import { Router, Request, Response } from 'express';
import { db } from '../lib/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req: Request, res: Response) => {
  try {
    const services = await db.service.findMany({
      orderBy: { displayOrder: 'asc' },
    });
    return res.json(services);
  } catch (error) {
    console.error('Failed to get services:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch services' });
  }
});

router.put('/:id', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const id = parseInt(req.params.id, 10);
  const data = req.body;

  if (isNaN(id)) {
    return res.status(400).json({ success: false, error: 'Invalid service ID' });
  }

  try {
    const service = await db.service.update({
      where: { id },
      data: {
        name: data.name,
        category: data.category,
        iconName: data.iconName,
        description: data.description,
        deliverable: data.deliverable,
        mostRequested: !!data.mostRequested,
        displayOrder: parseInt(data.displayOrder, 10) || 0,
      },
    });
    return res.json({ success: true, service });
  } catch (error) {
    console.error('Failed to update service:', error);
    return res.status(500).json({ success: false, error: 'Failed to update service' });
  }
});

router.post('/', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const data = req.body;

  try {
    const service = await db.service.create({
      data: {
        name: data.name,
        category: data.category,
        iconName: data.iconName,
        description: data.description,
        deliverable: data.deliverable,
        mostRequested: !!data.mostRequested,
        displayOrder: parseInt(data.displayOrder, 10) || 0,
      },
    });
    return res.json({ success: true, service });
  } catch (error) {
    console.error('Failed to create service:', error);
    return res.status(500).json({ success: false, error: 'Failed to create service' });
  }
});

router.delete('/:id', requireAuth, async (req: Request, res: Response): Promise<any> => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ success: false, error: 'Invalid service ID' });
  }

  try {
    await db.service.delete({
      where: { id },
    });
    return res.json({ success: true });
  } catch (error) {
    console.error('Failed to delete service:', error);
    return res.status(500).json({ success: false, error: 'Failed to delete service' });
  }
});

export default router;
