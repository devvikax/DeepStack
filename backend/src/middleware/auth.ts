import { Request, Response, NextFunction } from 'express';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'deepstack-technologies-super-secret-jwt-key'
);

export interface AuthenticatedRequest extends Request {
  user?: any;
}

export async function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<any> {
  const token = req.cookies.admin_session;
  if (!token) {
    return res.status(401).json({ success: false, error: 'Unauthorized. Session missing.' });
  }

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, error: 'Unauthorized. Invalid session.' });
  }
}
