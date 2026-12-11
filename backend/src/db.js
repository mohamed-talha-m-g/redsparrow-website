'use strict';

const fs = require('fs');
const { Pool } = require('pg');
const { SecretsManagerClient, GetSecretValueCommand } = require('@aws-sdk/client-secrets-manager');

const SCHEMA = `
CREATE TABLE IF NOT EXISTS assessment_requests (
  id          BIGSERIAL PRIMARY KEY,
  name        TEXT        NOT NULL,
  company     TEXT,
  phone       TEXT,
  email       TEXT,
  interests   TEXT[]      NOT NULL DEFAULT '{}',
  message     TEXT,
  status      TEXT        NOT NULL DEFAULT 'new',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT contact_present CHECK (phone IS NOT NULL OR email IS NOT NULL)
);
CREATE INDEX IF NOT EXISTS assessment_requests_created_at_idx ON assessment_requests (created_at DESC);
`;

/**
 * Reads the database username and password.
 * In AWS: from the RDS-managed secret in Secrets Manager (DB_SECRET_ARN), using
 * the ECS task role's credentials. Locally: from DB_USER / DB_PASSWORD.
 */
async function loadCredentials(env = process.env) {
  if (env.DB_SECRET_ARN) {
    const client = new SecretsManagerClient({ region: env.AWS_REGION });
    const out = await client.send(new GetSecretValueCommand({ SecretId: env.DB_SECRET_ARN }));
    const secret = JSON.parse(out.SecretString);
    return { user: secret.username, password: secret.password };
  }
  return { user: env.DB_USER, password: env.DB_PASSWORD };
}

async function createPool(env = process.env) {
  const { user, password } = await loadCredentials(env);
  const caPath = env.DB_CA_PATH || '/app/certs/rds-global-bundle.pem';
  // RDS forces TLS. Verify the server certificate against the AWS RDS CA bundle.
  const ssl = env.DB_SSL === 'false'
    ? false
    : { rejectUnauthorized: true, ca: fs.existsSync(caPath) ? fs.readFileSync(caPath, 'utf8') : undefined };

  return new Pool({
    host: env.DB_HOST,
    port: Number(env.DB_PORT || 5432),
    database: env.DB_NAME || 'redsparrow',
    user,
    password,
    ssl,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
  });
}

async function migrate(pool) {
  await pool.query(SCHEMA);
}

module.exports = { createPool, migrate, loadCredentials, SCHEMA };
