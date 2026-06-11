import { Router, Request, Response } from 'express';
import { db } from '../lib/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req: Request, res: Response) => {
  try {
    const testimonials = await db.testimonial.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return res.json(testimonials);
  } catch (error) {
    console.error('Failed to get testimonials:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch testimonials' });
  }
});

router.post('/', requireAuth, async (req: Request, res: Response) => {
  const data = req.body;

  try {
    const testimonial = await db.testimonial.create({
      data: {
        quote: data.quote,
        clientName: data.clientName,
        clientTitle: data.clientTitle,
        rating: parseInt(data.rating, 10) || 5,
        featured: !!data.featured,
        approved: !!data.approved,
      },
    });
    return res.json({ success: true, testimonial });
  } catch (error) {
    console.error('Failed to create testimonial:', error);
    return res.status(500).json({ success: false, error: 'Failed to create testimonial' });
  }
});

router.put('/:id', requireAuth, async (req: Request, res: Response) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const testimonial = await db.testimonial.update({
      where: { id },
      data: {
        quote: data.quote,
        clientName: data.clientName,
        clientTitle: data.clientTitle,
        rating: parseInt(data.rating, 10) || 5,
        featured: !!data.featured,
        approved: !!data.approved,
      },
    });
    return res.json({ success: true, testimonial });
  } catch (error) {
    console.error('Failed to update testimonial:', error);
    return res.status(500).json({ success: false, error: 'Failed to update testimonial' });
  }
});

router.delete('/:id', requireAuth, async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await db.testimonial.delete({
      where: { id },
    });
    return res.json({ success: true });
  } catch (error) {
    console.error('Failed to delete testimonial:', error);
    return res.status(500).json({ success: false, error: 'Failed to delete testimonial' });
  }
});

export default router;
