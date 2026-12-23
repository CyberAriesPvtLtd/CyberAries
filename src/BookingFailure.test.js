const http = require('http');

const booking = {
  name: 'Test Customer', email: 'customer@example.com', date: '2030-01-15', time: '2:00 pm', meetingType: 'Video call',
};

// Loads a fresh copy of the server with the given environment.
const post = async (env, path, body) => {
  const saved = { ...process.env };
  Object.assign(process.env, env);
  jest.resetModules();
  const server = http.createServer(require('../server/server'));
  await new Promise((resolve) => server.listen(0, resolve));
  try {
    // Plain http, so the browser-like test environment adds no CORS rules.
    return await new Promise((resolve, reject) => {
      const req = http.request({
        port: server.address().port, path, method: body ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json' },
      }, (res) => {
        let text = '';
        res.on('data', (chunk) => { text += chunk; });
        res.on('end', () => resolve({ status: res.statusCode, data: JSON.parse(text) }));
      });
      req.on('error', reject);
      req.end(body ? JSON.stringify(body) : undefined);
    });
  } finally {
    await new Promise((resolve) => server.close(resolve));
    Object.keys(process.env).forEach((key) => { if (!(key in saved)) delete process.env[key]; });
    Object.assign(process.env, saved);
  }
};

beforeEach(() => jest.spyOn(console, 'error').mockImplementation(() => {}));
afterEach(() => jest.restoreAllMocks());

test('does not confirm a booking when the calendar cannot be reached', async () => {
  const { status, data } = await post({
    NODE_ENV: 'development', BOOKING_GOOGLE_SCRIPT_URL: 'https://localhost:1/exec', BOOKING_API_SECRET: 'x',
  }, '/api/booking/create', booking);
  expect(status).toBe(502);
  expect(data).toMatchObject({ success: false, code: 'BOOKING_UNAVAILABLE' });
  expect(data.meetLink).toBeUndefined();
});

test('does not confirm a booking in production when the calendar is not configured', async () => {
  const { status, data } = await post({ VERCEL_ENV: 'production' }, '/api/booking/create', booking);
  expect(status).toBe(502);
  expect(data.success).toBe(false);
});

test('the HR test endpoint is not available on Vercel', async () => {
  const { status } = await post({ VERCEL: '1' }, '/api/test-google');
  expect(status).toBe(404);
});

test('health does not list environment variable names', async () => {
  const { data } = await post({}, '/api/health');
  expect(JSON.stringify(data)).not.toMatch(/_SECRET|_URL|matchedEnvKeys/);
});

test('a phone call needs a number, and the number reaches the calendar', async () => {
  const sent = [];
  jest.spyOn(console, 'log').mockImplementation(() => {});
  jest.spyOn(require('https'), 'request').mockImplementation((options, onResponse) => {
    const { PassThrough } = require('stream');
    const req = new PassThrough();
    let text = '';
    req.on('data', (chunk) => { text += chunk; });
    req.on('end', () => {
      sent.push(JSON.parse(text));
      const res = new PassThrough();
      res.statusCode = 200;
      res.headers = {};
      onResponse(res);
      res.end(JSON.stringify({ success: true }));
    });
    return req;
  });
  const env = { NODE_ENV: 'development', BOOKING_GOOGLE_SCRIPT_URL: 'https://script.test/exec', BOOKING_API_SECRET: 'x' };
  const call = { ...booking, meetingType: 'Phone call', note: 'About ISO 27001' };

  for (const phone of [undefined, '', '12345', 'call me maybe', '1234567890123456']) {
    const { status, data } = await post(env, '/api/booking/create', { ...call, phone });
    expect(status).toBe(400);
    expect(data.error).toMatch(/phone number/i);
  }
  expect(sent).toHaveLength(0);

  const { status } = await post(env, '/api/booking/create', { ...call, phone: ' +91 98765 43210 ' });
  expect(status).toBe(200);
  expect(sent[0].note).toBe('Call on +91 98765 43210\nAbout ISO 27001');

  await post(env, '/api/booking/create', { ...booking, note: 'Video' });
  expect(sent[1].note).toBe('Video');
});
