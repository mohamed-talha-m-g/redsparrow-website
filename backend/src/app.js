'use strict';

const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { validateAssessment } = require('./validate');

/**
 * Builds the Express app. `db` must expose query(text, params) -> Promise.
 * Injecting it keeps the app testable without a real database.
 */
function createApp({ db, notifier = { send: async () => {} }, logger = console } = {}) {
  if (!db) throw new Error('createApp needs a db');
  const app = express();

  app.disable('x-powered-by');
  // One proxy hop: the AWS Application Load Balancer.
  app.set('trust proxy', 1);
  app.use(helmet());
  app.use(express.json({ limit: '10kb' }));

  // Liveness: the process is up. Never touches the database.
  app.get('/api/healthz', (_req, res) => res.json({ status: 'ok' }));

  // Readiness: the database answers. The load balancer stops sending traffic if this fails.
  app.get('/api/readyz', async (_req, res) => {
    try {
      await db.query('SELECT 1');
      res.json({ status: 'ready' });
    } catch (err) {
      logger.error('readiness check failed:', err.message);
      res.status(503).json({ status: 'unavailable' });
    }
  });

  const submitLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5, // five submissions per IP per 15 minutes
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests. Please try again later.' },
  });

  app.post('/api/assessments', submitLimiter, async (req, res) => {
    // Honeypot: real visitors never fill the hidden "website" field.
    if (req.body && typeof req.body.website === 'string' && req.body.website.trim() !== '') {
      return res.status(201).json({ status: 'received' });
    }

    const result = validateAssessment(req.body);
    if (!result.ok) return res.status(400).json({ error: 'Validation failed', fields: result.errors });

    const d = result.data;
    try {
      const { rows } = await db.query(
        `INSERT INTO assessment_requests (name, company, phone, email, interests, message)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING id, created_at`,
        [d.name, d.company, d.phone, d.email, d.interests, d.message],
      );
      // Email you about the new request. Failures are logged, never shown to the visitor.
      await notifier.send(d, rows[0].id);
      return res.status(201).json({ status: 'received', id: rows[0].id });
    } catch (err) {
      logger.error('insert failed:', err.message);
      return res.status(500).json({ error: 'Could not save your request. Please try again.' });
    }
  });

  app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));

  // Malformed JSON and other errors: never leak stack traces.
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON' });
    if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Request too large' });
    logger.error('unhandled error:', err.message);
    return res.status(500).json({ error: 'Internal error' });
  });

  return app;
}

module.exports = { createApp };
