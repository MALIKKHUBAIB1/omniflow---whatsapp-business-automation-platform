import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import { connectDB } from './db.js';
import { apiRouter } from './routes.js';
import { webhookRouter } from './webhook.js';

const PORT = Number(process.env.PORT ?? 4000);
const MONGODB_URI = process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/omniflow';
const CORS_ORIGIN = (process.env.CORS_ORIGIN ?? 'http://localhost:3000')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const app = express();
app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

app.use('/api', apiRouter);
app.use('/webhooks/whatsapp', webhookRouter);

// 404 + error handler
app.use((_req, res) => res.status(404).json({ error: 'Not found' }));
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  const message = err instanceof Error ? err.message : 'Internal error';
  const status =
    typeof err === 'object' && err !== null && 'status' in err
      ? Number((err as { status: unknown }).status) || 500
      : 500;
  res.status(status).json({ error: message });
});

async function main() {
  try {
    await connectDB(MONGODB_URI);
  } catch (err) {
    console.error(`[db] connection failed: ${(err as Error).message}`);
    console.error('[db] start MongoDB or set MONGODB_URI, then restart the backend.');
  }
  app.listen(PORT, () => {
    console.log(`[api] listening on http://localhost:${PORT}`);
    console.log(`[api] health: http://localhost:${PORT}/health`);
  });
}

void main();
