import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import path from 'path';

// Load env variables from root
dotenv.config({ path: path.resolve(__dirname, '..', '..', '.env') });

// Import routers (using relative .js imports to satisfy NodeNext resolution)
import authRouter from './routes/auth.js';
import leadsRouter from './routes/leads.js';
import projectsRouter from './routes/projects.js';
import foundersRouter from './routes/founders.js';
import servicesRouter from './routes/services.js';
import testimonialsRouter from './routes/testimonials.js';
import settingsRouter from './routes/settings.js';
import analyticsRouter from './routes/analytics.js';
import publicRouter from './routes/public.js';
import uploadRouter from './routes/upload.js';
import consultationsRouter from './routes/consultations.js';
import { startEmailRetryWorker } from './services/emailService.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware configuration
const allowedOrigins = ['http://localhost:3000', 'http://127.0.0.1:3000'];
if (process.env.FRONTEND_URL) {
  allowedOrigins.push(process.env.FRONTEND_URL);
}

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like server-to-server or curl)
    if (!origin) return callback(null, true);
    
    // Check if origin matches allowed list or is a Vercel preview URL
    const isAllowed = allowedOrigins.includes(origin) || origin.endsWith('.vercel.app');
    
    if (isAllowed) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Route bindings
app.use('/api/auth', authRouter);
app.use('/api/leads', leadsRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/founders', foundersRouter);
app.use('/api/services', servicesRouter);
app.use('/api/testimonials', testimonialsRouter);
app.use('/api/settings', settingsRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api/public', publicRouter);
app.use('/api/upload', uploadRouter);
app.use('/api/consultations', consultationsRouter);

// Basic health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`🚀 DeepStack backend server running on http://localhost:${PORT}`);
  startEmailRetryWorker();
});
// Trigger watch reload after DATABASE_URL restoration
