import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import { db } from '../lib/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// Ingest page view
router.post('/record', async (req: Request, res: Response): Promise<any> => {
  try {
    const { path: viewPath, referrer } = req.body;

    if (!viewPath) {
      return res.status(400).json({ error: 'Path is required' });
    }

    // Skip tracking admin routes or API calls to maintain clean stats
    if (viewPath.startsWith('/admin') || viewPath.startsWith('/api')) {
      return res.json({ success: true, ignored: true });
    }

    const userAgent = req.headers['user-agent'] || null;
    const ipHeader = req.headers['x-forwarded-for'];
    const ip = (typeof ipHeader === 'string' ? ipHeader.split(',')[0] : null) || req.socket.remoteAddress || '127.0.0.1';

    // Privacy-respecting hash of the IP address (synchronous crypto in Node)
    const ipHash = crypto.createHash('sha256').update(ip).digest('hex');

    await db.pageView.create({
      data: {
        path: viewPath,
        referrer: referrer || null,
        userAgent,
        ipHash,
      },
    });

    return res.json({ success: true });
  } catch (error) {
    console.error('Analytics tracking error:', error);
    return res.status(500).json({ error: 'Failed to record page view' });
  }
});

// Admin stats endpoint (requires authentication)
router.get('/stats', requireAuth, async (req: Request, res: Response) => {
  try {
    const [
      totalLeads,
      newLeads,
      contactedLeads,
      activeProjects,
      approvedTestimonials,
      totalVisits,
    ] = await Promise.all([
      db.lead.count(),
      db.lead.count({ where: { status: 'NEW' } }),
      db.lead.count({ where: { status: { in: ['CONTACTED', 'PROPOSAL_SENT'] } } }),
      db.project.count({ where: { visible: true } }),
      db.testimonial.count({ where: { approved: true } }),
      db.pageView.count(),
    ]);

    // Calculate conversion rate
    const conversionRate = totalVisits > 0 ? ((totalLeads / totalVisits) * 100).toFixed(1) : '0.0';

    // Last 7 days visitor counts for line chart
    const chartData: { date: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      const nextD = new Date(d);
      nextD.setDate(d.getDate() + 1);

      const count = await db.pageView.count({
        where: {
          createdAt: {
            gte: d,
            lt: nextD,
          },
        },
      });

      chartData.push({
        date: d.toLocaleDateString('en-US', { weekday: 'short' }),
        count,
      });
    }

    // Top visited paths
    const pageViews = await db.pageView.findMany({
      select: { path: true },
    });

    const pathCounts: { [key: string]: number } = {};
    pageViews.forEach(pv => {
      pathCounts[pv.path] = (pathCounts[pv.path] || 0) + 1;
    });

    const topPaths = Object.entries(pathCounts)
      .map(([path, count]) => ({ path, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Recent leads
    const recentLeads = await db.lead.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
    });

    return res.json({
      metrics: {
        totalLeads,
        newLeads,
        contactedLeads,
        activeProjects,
        approvedTestimonials,
        totalVisits,
        conversionRate,
      },
      chartData,
      topPaths,
      recentLeads: recentLeads.map(l => ({
        id: l.id,
        name: l.name,
        email: l.email,
        interest: l.interest,
        budget: l.budget,
        status: l.status,
        createdAt: l.createdAt,
      })),
    });
  } catch (error) {
    console.error('Failed to compile stats:', error);
    return res.status(500).json({ success: false, error: 'Failed to compile stats' });
  }
});

export default router;
