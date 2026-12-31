import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import handler from '../api/contact.js';
import { contactEmail } from './emailTemplate.js';
import { checkRateLimit, validateContactPayload } from './validateContact.js';

/* No test here touches the network: fetch is replaced throughout. */
const realFetch = globalThis.fetch;
const realError = console.error;
let calls;
let logs;
let ipCounter = 0;

beforeEach(() => {
  calls = [];
  logs = [];
  console.error = (line) => logs.push(line);
  process.env.RESEND_API_KEY = 'test-key-not-real';
  delete process.env.CONTACT_WEBHOOK_URL;
  delete process.env.CONTACT_TO_EMAIL;
  delete process.env.CONTACT_FROM_EMAIL;
  mockResend(200, { id: 'email-1' });
});
afterEach(() => {
  globalThis.fetch = realFetch;
  console.error = realError;
});

function mockResend(status, body) {
  globalThis.fetch = async (url, options) => {
    calls.push({ url, headers: options.headers, body: JSON.parse(options.body) });
    return new Response(JSON.stringify(body), { status });
  };
}

const GOOD = {
  fullName: 'Test Visitor',
  email: 'visitor@example.com',
  subject: 'Internship question',
  message: 'Hello, this is a test message.\nSecond line.',
  website: '',
  elapsedMs: 9000,
  submissionId: 'draft-1',
};

async function send(body, { method = 'POST', headers = {}, ip = `10.0.0.${(ipCounter += 1)}` } = {}) {
  const res = { headers: {}, setHeader: (k, v) => (res.headers[k] = v), status: (c) => ((res.code = c), res), json: (b) => ((res.body = b), res) };
  await handler({ method, body, headers: { 'content-type': 'application/json', host: 'site.example', 'x-real-ip': ip, ...headers } }, res);
  return res;
}

test('sends a valid message with the right recipient, Reply-To and content', async () => {
  const res = await send(GOOD, { headers: { origin: 'https://site.example' } });
  assert.equal(res.code, 201);
  assert.equal(res.body.success, true);
  const [{ url, headers, body }] = calls;
  assert.equal(url, 'https://api.resend.com/emails');
  assert.deepEqual(body.to, ['mhdshafin.professional@gmail.com']);
  assert.equal(body.reply_to, GOOD.email);
  assert.match(body.subject, /Internship question/);
  for (const part of [GOOD.fullName, GOOD.email, GOOD.subject, 'Second line.']) {
    assert.ok(body.text.includes(part) && body.html.includes(part), part);
  }
  assert.ok(headers['Idempotency-Key'].length <= 256);
  assert.ok(!JSON.stringify(res.body).includes('test-key'));
});

test('rejects empty and invalid fields without sending', async () => {
  for (const [field, value] of [['fullName', ''], ['fullName', '   '], ['subject', ''], ['message', ''], ['message', 'short'], ['email', ''], ['email', 'nope'], ['email', 'a@b'], ['email', 'a@b..com'], ['email', 'a b@c.com'], ['email', 'a@b.com,c@d.com'], ['message', 'x'.repeat(4001)], ['fullName', { a: 1 }]]) {
    const res = await send({ ...GOOD, [field]: value });
    assert.equal(res.code, 400, `${field}=${JSON.stringify(value).slice(0, 20)}`);
    assert.equal(res.body.field, field);
  }
  for (const body of [undefined, null, 'not json', []]) assert.equal((await send(body)).code, 400);
  assert.equal(calls.length, 0);
});

test('never reports success when delivery fails', async () => {
  for (const [status, body] of [[401, { name: 'missing_api_key' }], [403, { name: 'validation_error' }], [429, { name: 'daily_quota_exceeded' }], [500, {}], [200, {}]]) {
    mockResend(status, body);
    const res = await send(GOOD);
    assert.equal(res.code, 502);
    assert.equal(res.body.success, false);
  }
  globalThis.fetch = async () => { throw new TypeError('network down'); };
  assert.equal((await send(GOOD)).code, 502);
  assert.ok(logs.length === 6 && !logs.join().includes(GOOD.email), 'failures are logged without visitor details');
});

test('says so when no delivery service is configured', async () => {
  delete process.env.RESEND_API_KEY;
  const res = await send(GOOD);
  assert.equal(res.code, 503);
  assert.equal(res.body.success, false);
});

test('blocks spam: hidden field, instant submit, too many links', async () => {
  for (const change of [{ website: 'x' }, { elapsedMs: 100 }, { elapsedMs: undefined }, { message: 'http://a.co '.repeat(6) }]) {
    assert.equal((await send({ ...GOOD, ...change })).code, 400);
  }
  assert.equal(calls.length, 0);
});

test('blocks other websites, other content types and other methods', async () => {
  assert.equal((await send(GOOD, { headers: { origin: 'https://evil.example' } })).code, 403);
  assert.equal((await send(GOOD, { headers: { 'content-type': 'text/plain' } })).code, 415);
  assert.equal((await send(GOOD, { method: 'GET' })).code, 405);
  assert.equal(calls.length, 0);
});

test('limits each address to five messages in ten minutes', async () => {
  for (let i = 0; i < 5; i += 1) assert.equal((await send(GOOD, { ip: '10.9.9.9' })).code, 201);
  const res = await send(GOOD, { ip: '10.9.9.9' });
  assert.equal(res.code, 429);
  assert.ok(Number(res.headers['Retry-After']) > 0);
  assert.equal(checkRateLimit('10.9.9.9', Date.now() + 11 * 60 * 1000).allowed, true);
});

test('a retry reuses its key, a changed message does not', async () => {
  await send(GOOD);
  await send(GOOD);
  await send({ ...GOOD, message: `${GOOD.message} More.` });
  const keys = calls.map((c) => c.headers['Idempotency-Key']);
  assert.equal(keys[0], keys[1]);
  assert.deepEqual(calls[0].body, calls[1].body);
  assert.notEqual(keys[0], keys[2]);
});

test('escapes HTML and strips line breaks from header fields', () => {
  const { data } = validateContactPayload({ ...GOOD, fullName: '<img src=x onerror=alert(1)>', subject: 'Hi\r\nBcc: victim@example.com' });
  assert.ok(!/[\r\n]/.test(data.subject));
  const { html } = contactEmail({ ...data, message: '<script>alert(1)</script>', referenceId: 'MSG-1' });
  assert.ok(!html.includes('<script>') && !html.includes('<img'));
});
