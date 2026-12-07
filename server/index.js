/* global process */
import express from 'express';
import cors from 'cors';
import { loadEnv } from 'vite';
import { initialCustomers } from '../src/data/initialData.js';

const app = express();
const PORT = process.env.PORT || 4000;
const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');
const allowedOrigins = (env.CORS_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

if (allowedOrigins.length === 0) {
  throw new Error('CORS_ORIGINS must contain at least one allowed origin');
}

app.use(cors({
  origin: (origin, callback) => {
    callback(null, !origin || allowedOrigins.includes(origin));
  },
  credentials: true,
}));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'LeadSight API running' });
});

// Return initial customers as a simple read-only API for frontend development
app.get('/api/customers', (req, res) => {
  try {
    return res.json({ customers: initialCustomers });
  } catch {
    return res.status(500).json({ error: 'Failed to load customers' });
  }
});

app.listen(PORT, () => {
  console.log(`LeadSight API listening on http://localhost:${PORT}`);
});
