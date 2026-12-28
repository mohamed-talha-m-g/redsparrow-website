'use strict';

const request = require('supertest');
const { createApp } = require('../src/app');
const { createNotifier } = require('../src/notify');
const { ALLOWED_INTERESTS } = require('../src/validate');

const quiet = { error: () => {} };

function fakeDb({ fail = false } = {}) {
  const calls = [];
  return {
    calls,
    query: async (text, params) => {
      calls.push({ text, params });
      if (fail) throw new Error('db down');
      if (text.startsWith('INSERT')) return { rows: [{ id: 42, created_at: new Date() }] };
      return { rows: [{ '?column?': 1 }] };
    },
  };
}

const valid = {
  name: 'Ravi Kumar',
  company: 'Ambur Leathers',
  phone: '+91 98765 43210',
  email: 'Ravi@Example.com',
  interests: ['Tannery web app'],
  message: 'Please call after 4 pm',
};

describe('health checks', () => {
  test('healthz is always ok', async () => {
    const res = await request(createApp({ db: fakeDb({ fail: true }), logger: quiet })).get('/api/healthz');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('readyz is ok when the database answers', async () => {
    const res = await request(createApp({ db: fakeDb(), logger: quiet })).get('/api/readyz');
    expect(res.status).toBe(200);
  });

  test('readyz is 503 when the database is down', async () => {
    const res = await request(createApp({ db: fakeDb({ fail: true }), logger: quiet })).get('/api/readyz');
    expect(res.status).toBe(503);
  });
});

describe('POST /api/assessments', () => {
  test('stores a valid request with parameterised SQL', async () => {
    const db = fakeDb();
    const res = await request(createApp({ db, logger: quiet })).post('/api/assessments').send(valid);
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ status: 'received', id: 42 });
    const insert = db.calls.find((c) => c.text.startsWith('INSERT'));
    expect(insert.text).toContain('$1');
    expect(insert.params[3]).toBe('ravi@example.com');
    expect(insert.params[4]).toEqual(valid.interests);
  });

  test('accepts email only', async () => {
    const res = await request(createApp({ db: fakeDb(), logger: quiet }))
      .post('/api/assessments').send({ name: 'Asha', email: 'asha@example.in' });
    expect(res.status).toBe(201);
  });

  test('accepts exactly what the website form sends', async () => {
    const db = fakeDb();
    const res = await request(createApp({ db, logger: quiet })).post('/api/assessments').send({
      name: 'Asha', email: '', phone: '+91 98765 43210', website: '', interests: ['School web app'],
    });
    expect(res.status).toBe(201);
    expect(db.calls[0].params).toEqual(['Asha', null, '+91 98765 43210', null, ['School web app'], null]);
  });

  test.each(ALLOWED_INTERESTS)('accepts the choice "%s"', async (choice) => {
    const res = await request(createApp({ db: fakeDb(), logger: quiet }))
      .post('/api/assessments').send({ ...valid, interests: [choice] });
    expect(res.status).toBe(201);
  });

  test('rejects a request with no phone and no email', async () => {
    const res = await request(createApp({ db: fakeDb(), logger: quiet }))
      .post('/api/assessments').send({ name: 'Asha' });
    expect(res.status).toBe(400);
    expect(res.body.fields.contact).toBeDefined();
  });

  test('rejects unknown services', async () => {
    const res = await request(createApp({ db: fakeDb(), logger: quiet }))
      .post('/api/assessments').send({ ...valid, interests: ['Free laptops'] });
    expect(res.status).toBe(400);
    expect(res.body.fields.interests).toBeDefined();
  });

  test('rejects a bad email and a missing name', async () => {
    const res = await request(createApp({ db: fakeDb(), logger: quiet }))
      .post('/api/assessments').send({ name: '', email: 'not-an-email' });
    expect(res.status).toBe(400);
    expect(res.body.fields.name).toBeDefined();
    expect(res.body.fields.email).toBeDefined();
  });

  test('rejects non-string fields (no type confusion)', async () => {
    const res = await request(createApp({ db: fakeDb(), logger: quiet }))
      .post('/api/assessments').send({ name: { $ne: 1 }, email: 'a@b.co' });
    expect(res.status).toBe(400);
  });

  test('silently drops bots that fill the honeypot', async () => {
    const db = fakeDb();
    const res = await request(createApp({ db, logger: quiet }))
      .post('/api/assessments').send({ ...valid, website: 'http://spam.example' });
    expect(res.status).toBe(201);
    expect(db.calls.length).toBe(0);
  });

  test('returns 500 without leaking details when the insert fails', async () => {
    const res = await request(createApp({ db: fakeDb({ fail: true }), logger: quiet }))
      .post('/api/assessments').send(valid);
    expect(res.status).toBe(500);
    expect(JSON.stringify(res.body)).not.toContain('db down');
  });

  test('rejects malformed JSON', async () => {
    const res = await request(createApp({ db: fakeDb(), logger: quiet }))
      .post('/api/assessments').set('Content-Type', 'application/json').send('{"name":');
    expect(res.status).toBe(400);
  });

  test('rate limits after 5 submissions from one IP', async () => {
    const app = createApp({ db: fakeDb(), logger: quiet });
    for (let i = 0; i < 5; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      await request(app).post('/api/assessments').send(valid);
    }
    const res = await request(app).post('/api/assessments').send(valid);
    expect(res.status).toBe(429);
  });
});

describe('email notification', () => {
  test('sends one email per saved request', async () => {
    const sent = [];
    const notifier = { send: async (d, id) => { sent.push({ d, id }); } };
    const res = await request(createApp({ db: fakeDb(), notifier, logger: quiet }))
      .post('/api/assessments').send(valid);
    expect(res.status).toBe(201);
    expect(sent).toHaveLength(1);
    expect(sent[0].id).toBe(42);
    expect(sent[0].d.email).toBe('ravi@example.com');
  });

  test('does not email for honeypot bots or failed inserts', async () => {
    const sent = [];
    const notifier = { send: async () => { sent.push(1); } };
    await request(createApp({ db: fakeDb(), notifier, logger: quiet }))
      .post('/api/assessments').send({ ...valid, website: 'x' });
    await request(createApp({ db: fakeDb({ fail: true }), notifier, logger: quiet }))
      .post('/api/assessments').send(valid);
    expect(sent).toHaveLength(0);
  });

  test('notifier is off without NOTIFY_FROM and NOTIFY_TO', () => {
    expect(createNotifier({}).enabled).toBe(false);
  });

  test('a failing SES call is logged, not thrown', async () => {
    const errors = [];
    const client = { send: async () => { throw new Error('ses down'); } };
    const n = createNotifier(
      { NOTIFY_FROM: 'no-reply@example.in', NOTIFY_TO: 'me@example.in' },
      { client, logger: { error: (...a) => errors.push(a.join(' ')) } },
    );
    await expect(n.send({ ...valid, interests: [] }, 1)).resolves.toBeUndefined();
    expect(errors[0]).toContain('ses down');
  });

  test('builds the email with reply-to set to the visitor', async () => {
    let cmd;
    const client = { send: async (c) => { cmd = c; } };
    const n = createNotifier({ NOTIFY_FROM: 'no-reply@example.in', NOTIFY_TO: 'me@example.in' }, { client });
    await n.send({ ...valid, email: 'ravi@example.com' }, 7);
    expect(cmd.input.Destination.ToAddresses).toEqual(['me@example.in']);
    expect(cmd.input.ReplyToAddresses).toEqual(['ravi@example.com']);
    expect(cmd.input.Content.Simple.Body.Text.Data).toContain('#7');
    expect(cmd.input.Content.Simple.Subject.Data).toBe('New demo request: Ravi Kumar (Ambur Leathers)');
  });

  test('leaves out the company and message lines when the form does not send them', async () => {
    let cmd;
    const client = { send: async (c) => { cmd = c; } };
    const n = createNotifier({ NOTIFY_FROM: 'no-reply@example.in', NOTIFY_TO: 'me@example.in' }, { client });
    await n.send({ name: 'Asha', phone: '+91 98765 43210', email: null, interests: ['School web app'] }, 8);
    const text = cmd.input.Content.Simple.Body.Text.Data;
    expect(text).toContain('School web app');
    expect(text).not.toMatch(/Company|Message/);
    expect(cmd.input.ReplyToAddresses).toBeUndefined();
  });
});

describe('security headers and unknown routes', () => {
  test('sets helmet headers and hides x-powered-by', async () => {
    const res = await request(createApp({ db: fakeDb(), logger: quiet })).get('/api/healthz');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });

  test('unknown api route is 404 JSON', async () => {
    const res = await request(createApp({ db: fakeDb(), logger: quiet })).get('/api/nope');
    expect(res.status).toBe(404);
  });
});
