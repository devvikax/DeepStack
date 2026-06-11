import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import { db } from '../lib/db.js';

const router = Router();

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'deepstack-technologies-super-secret-jwt-key'
);

router.post('/login', async (req: Request, res: Response): Promise<any> => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, error: 'Username and password are required.' });
  }

  try {
    const admin = await db.admin.findUnique({
      where: { username },
    });

    if (!admin) {
      return res.status(401).json({ success: false, error: 'Invalid username or password.' });
    }

    const passwordMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!passwordMatch) {
      return res.status(401).json({ success: false, error: 'Invalid username or password.' });
    }

    // Generate JWT
    const token = await new SignJWT({ userId: admin.id, username: admin.username })
      .setProtectedHeader({ alg: 'HS256' })
      .setExpirationTime('24h')
      .sign(JWT_SECRET);

    // Set Cookie
    res.cookie('admin_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 1000, // 24 hours in ms
      path: '/',
    });

    return res.json({ success: true });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ success: false, error: 'An unexpected error occurred.' });
  }
});

router.post('/logout', (req: Request, res: Response) => {
  res.clearCookie('admin_session', { path: '/' });
  return res.json({ success: true });
});

router.get('/session', async (req: Request, res: Response): Promise<any> => {
  const token = req.cookies.admin_session;
  if (!token) {
    return res.json({ session: null });
  }

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return res.json({ session: payload });
  } catch (error) {
    return res.json({ session: null });
  }
});

export default router;
