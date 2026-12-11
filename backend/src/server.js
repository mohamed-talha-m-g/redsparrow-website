'use strict';

const { createApp } = require('./app');
const { createPool, migrate } = require('./db');
const { createNotifier } = require('./notify');

const PORT = Number(process.env.PORT || 8080);

async function main() {
  const pool = await createPool();
  await migrate(pool);
  const notifier = createNotifier();
  console.log(`email notifications ${notifier.enabled ? 'on' : 'off'}`);
  const app = createApp({ db: pool, notifier });

  const server = app.listen(PORT, () => console.log(`api listening on :${PORT}`));

  // Graceful shutdown so rolling updates never drop a request.
  const shutdown = (signal) => {
    console.log(`${signal} received, shutting down`);
    server.close(async () => {
      await pool.end().catch(() => {});
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 15000).unref();
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

main().catch((err) => {
  console.error('startup failed:', err.message);
  process.exit(1);
});
