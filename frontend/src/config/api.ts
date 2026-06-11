// Centralized API backend URL resolver for frontend fetches.
// Defaults to local Express port during local development, but points to process.env.BACKEND_URL in production (e.g. Render/Railway).
export const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000';
