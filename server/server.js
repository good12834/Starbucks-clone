import './config/env.js';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import timeout from 'connect-timeout';

import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import orderRoutes from './routes/orders.js';
import rewardRoutes from './routes/rewards.js';
import paymentRoutes from './routes/payments.js';

import { errorHandler } from './middleware/errorHandler.js';
import { generalLimiter } from './middleware/rateLimit.js';

import initDB from './utils/initDB.js';
import logger, { stream } from './utils/logger.js';
import { pool } from './utils/db.js';

const app = express();
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", 'https://js.stripe.com'],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'", 'https://api.stripe.com'],
        fontSrc: ["'self'", 'https:', 'data:'],
        frameSrc: ["'self'", 'https://js.stripe.com', 'https://hooks.stripe.com'],
        objectSrc: ["'none'"],
        upgradeInsecureRequests: [],
      },
    },
    crossOriginEmbedderPolicy: false,
    hsts: { maxAge: 31_536_000, includeSubDomains: true, preload: true },
  })
);
const ALLOWED_ORIGINS = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim());
app.use(
  cors({
    origin(origin, cb) {
      if (!origin) return cb(null, true);
      if (ALLOWED_ORIGINS.includes(origin)) return cb(null, true);
      cb(new Error(`CORS: origin '${origin}' is not allowed`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
    exposedHeaders: ['X-Request-ID', 'X-RateLimit-Remaining'],
    maxAge: 86_400,
  })
);
app.use(timeout('15s'));
app.use((req, _res, next) => {
  if (!req.timedout) next();
});

app.use(express.json({ limit: '50kb' }));
app.use(express.urlencoded({ extended: true, limit: '50kb' }));

app.use(compression({ level: 6 }));

app.use(
  morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev', {
    stream,
    skip: (req) => req.url === '/api/v1/health',
  })
);

app.use((req, res, next) => {
  const id = req.headers['x-request-id'] || crypto.randomUUID();
  req.requestId = id;
  res.setHeader('X-Request-ID', id);
  next();
});

app.use(generalLimiter);

if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

const API = '/api/v1';

app.use(`${API}/auth`, authRoutes);
app.use(`${API}/products`, productRoutes);
app.use(`${API}/orders`, orderRoutes);
app.use(`${API}/rewards`, rewardRoutes);
app.use(`${API}/payments`, paymentRoutes);

app.get(`${API}/health`, (_req, res) => {
  const mem = process.memoryUsage();
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())}s`,
    version: process.env.npm_package_version ?? '1.0.0',
    environment: process.env.NODE_ENV ?? 'development',
    memory: {
      heapUsed: `${Math.round(mem.heapUsed / 1024 / 1024)} MB`,
      heapTotal: `${Math.round(mem.heapTotal / 1024 / 1024)} MB`,
      rss: `${Math.round(mem.rss / 1024 / 1024)} MB`,
    },
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

let server;

function notFoundHandler(req, res) {
  res.status(404).json({
    error: `Cannot ${req.method} ${req.originalUrl}`,
    requestId: req.requestId,
  });
}

function gracefulShutdown(signal) {
  logger.info(`${signal} received — shutting down gracefully…`);

  server?.close(async () => {
    logger.info('HTTP server closed');
    try {
      await pool.end();
      logger.info('MySQL pool drained');
    } catch (err) {
      logger.error('Error draining MySQL pool:', err);
    }
    logger.info('Goodbye');
    process.exit(0);
  });

  setTimeout(() => {
    logger.error('Forced shutdown — 10 s timeout exceeded');
    process.exit(1);
  }, 10_000).unref();
}

process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled Promise Rejection:', reason);
  gracefulShutdown('unhandledRejection');
});

process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err);
  gracefulShutdown('uncaughtException');
});
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

const PORT = Number(process.env.PORT) || 4000;
const HOST = process.env.HOST || '0.0.0.0';
initDB()
  .then(() => {
    server = app.listen(PORT, HOST, () => {
      const pad = (k, v) => logger.info(`│  ${k.padEnd(20)}${v}`);
      const rule = '─'.repeat(50);
      logger.info(`┌${rule}┐`);
      logger.info(`│${'  ☕  Starbucks Clone API  —  Ready'.padEnd(50)}│`);
      logger.info(`├${rule}┤`);
      pad('URL:', `http://localhost:${PORT}`);
      pad('API base:', `http://localhost:${PORT}${API}`);
      pad('Health check:', `http://localhost:${PORT}${API}/health`);
      pad('Environment:', process.env.NODE_ENV ?? 'development');
      pad('CORS origins:', ALLOWED_ORIGINS.join(', '));
      pad('Node.js:', process.version);
      logger.info(`└${rule}┘`);
    });
  })
  .catch((err) => {
    logger.error('Failed to initialise database — aborting boot', err);
  });
export default app;




