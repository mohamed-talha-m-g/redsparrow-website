'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const tls = require('tls');
const { createPool, migrate, loadCredentials, loadCa, SCHEMA } = require('../src/db');

const CERT = '-----BEGIN CERTIFICATE-----\nMIIB\n-----END CERTIFICATE-----\n';

function tmpFile(name, content) {
  const p = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'rs-')), name);
  fs.writeFileSync(p, content);
  return p;
}

const quiet = () => jest.spyOn(console, 'log').mockImplementation(() => {});

describe('loadCa (RDS certificate bundle)', () => {
  afterEach(() => jest.restoreAllMocks());

  test('trusts the RDS bundle on top of the normal public roots', () => {
    quiet();
    const ca = loadCa(tmpFile('bundle.pem', CERT + CERT));
    expect(ca).toHaveLength(tls.rootCertificates.length + 1);
    expect(ca[ca.length - 1]).toContain('BEGIN CERTIFICATE');
  });

  test('fails loudly when the bundle file is missing', () => {
    expect(() => loadCa('/no/such/bundle.pem')).toThrow(/not readable/);
  });

  test('fails loudly when the file holds no certificates', () => {
    expect(() => loadCa(tmpFile('empty.pem', '<html>not a cert</html>'))).toThrow(/no certificates/);
  });
});

describe('loadCredentials', () => {
  test('uses DB_USER and DB_PASSWORD when no secret is configured', async () => {
    await expect(loadCredentials({ DB_USER: 'u', DB_PASSWORD: 'p' })).resolves.toEqual({ user: 'u', password: 'p' });
  });
});

describe('createPool', () => {
  afterEach(() => jest.restoreAllMocks());

  test('verifies the database certificate with the RDS bundle', async () => {
    quiet();
    const pool = await createPool({
      DB_HOST: 'db.example', DB_USER: 'u', DB_PASSWORD: 'p', DB_CA_PATH: tmpFile('b.pem', CERT),
    });
    expect(pool.options.ssl.rejectUnauthorized).toBe(true);
    expect(pool.options.ssl.ca.length).toBeGreaterThan(1);
    expect(pool.options.port).toBe(5432);
    expect(pool.options.database).toBe('redsparrow');
    await pool.end();
  });

  test('refuses to start without a readable bundle', async () => {
    await expect(createPool({ DB_HOST: 'db.example', DB_USER: 'u', DB_PASSWORD: 'p', DB_CA_PATH: '/missing.pem' }))
      .rejects.toThrow(/not readable/);
  });

  test('reads the password again for every new connection, so a changed password is picked up', async () => {
    const env = { DB_HOST: 'localhost', DB_USER: 'u', DB_PASSWORD: 'old', DB_SSL: 'false' };
    const pool = await createPool(env);
    await expect(pool.options.password()).resolves.toBe('old');
    env.DB_PASSWORD = 'new';
    await expect(pool.options.password()).resolves.toBe('new');
    await pool.end();
  });

  test('allows TLS to be switched off for local development only', async () => {
    const pool = await createPool({ DB_HOST: 'localhost', DB_USER: 'u', DB_PASSWORD: 'p', DB_SSL: 'false', DB_PORT: '5433' });
    expect(pool.options.ssl).toBe(false);
    expect(pool.options.port).toBe(5433);
    await pool.end();
  });
});

describe('migrate', () => {
  test('creates the assessment_requests table', async () => {
    const calls = [];
    await migrate({ query: async (sql) => { calls.push(sql); } });
    expect(calls).toEqual([SCHEMA]);
    expect(SCHEMA).toContain('CREATE TABLE IF NOT EXISTS assessment_requests');
  });
});
