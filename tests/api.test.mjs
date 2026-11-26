import assert from 'node:assert/strict';
import { test } from 'node:test';

const base = process.env.DEVPATH_TEST_URL;

test('la API sirve el frontend, el catálogo, lecciones y estados de recursos', { skip: !base }, async () => {
  const request = path => fetch(new URL(path, base));
  const home = await request('/');
  assert.equal(home.status, 200);
  assert.match(await home.text(), /js\/app\.js/);
  assert.match(home.headers.get('content-security-policy'), /frame-ancestors 'none'/);

  const health = await (await request('/api/health')).json();
  assert.equal(health.status, 'ok');
  if (health.accountsEnabled && process.env.DEVPATH_TEST_ACCOUNTS === '1') {
    const spec = await request('/swagger/v1/swagger.json');
    assert.equal(spec.status, 200);
    assert.ok((await spec.json()).paths['/api/courses']);
  }
  const courses = await (await request('/api/courses')).json();
  assert.equal(courses.length, 9);
  const modules = await (await request('/api/courses/fundamentos/modules')).json();
  assert.equal(modules.length, 7);
  const response = await request('/api/lessons/fundamentos-logica-bucles');
  assert.equal(response.status, 200);
  assert.match((await response.json()).markdown, /acumulador/);
  assert.equal((await request('/api/courses/inexistente')).status, 404);
  const markdown = await request('/content/fundamentals/logica/bucles.md');
  assert.equal(markdown.status, 200);
  assert.match(markdown.headers.get('content-type'), /text\/plain/);
});

test('registro, sesión, progreso aislado y laboratorio autenticado', {
  skip: !base || process.env.DEVPATH_TEST_ACCOUNTS !== '1'
}, async () => {
  const url = path => new URL(path, base);
  const post = (path, body, cookie = '') => fetch(url(path), {
    method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: cookie, 'X-DevPath-Request': '1' },
    body: JSON.stringify(body)
  });
  const get = (path, cookie = '') => fetch(url(path), { headers: { Cookie: cookie } });
  assert.equal((await get('/api/progress')).status, 401);
  const suffix = crypto.randomUUID();
  const password = 'Demo!' + crypto.randomUUID();
  const first = { email: 'first-' + suffix + '@example.test', password };
  const second = { email: 'second-' + suffix + '@example.test', password };
  async function signUp(account) {
    const response = await post('/api/auth/register', account);
    assert.equal(response.status, 200, await response.clone().text());
    return response.headers.get('set-cookie').split(';')[0];
  }
  const firstCookie = await signUp(first);
  const secondCookie = await signUp(second);
  const session = await get('/api/auth/session', firstCookie);
  assert.equal((await session.json()).email, first.email);
  const progress = [{ kind: 'lesson', contentId: 'fundamentos-logica-bucles' }];
  for (let i = 0; i < 2; i++) {
    const result = await post('/api/progress', progress, firstCookie);
    assert.equal(result.status, 200);
    assert.deepEqual(await result.json(), progress);
  }
  assert.deepEqual(await (await get('/api/progress', secondCookie)).json(), []);
  assert.equal((await post('/api/auth/login', { ...first, password: 'incorrecta' })).status, 401);
  assert.equal((await post('/api/auth/login', first)).status, 200);
  const health = await (await get('/api/health')).json();
  if (health.runnerEnabled) {
    const code = { language: 'javascript', source: 'console.log(150 * 3)' };
    assert.equal((await post('/api/runs', code)).status, 401);
    const run = await post('/api/runs', code, firstCookie);
    assert.equal(run.status, 200, await run.clone().text());
    const result = await run.json();
    assert.equal(result.status, 'ok');
    assert.equal(result.stdout.trim(), '450');
    const invalid = await post('/api/runs', { language: 'sql', source: 'SELECT 1' }, firstCookie);
    assert.equal(invalid.status, 400);
    const failed = await post('/api/runs', { ...code, source: 'throw Error("test")' }, firstCookie);
    assert.equal(failed.status, 200);
    assert.equal((await failed.json()).status, 'runtime-error');
    const excessive = await post('/api/runs', { ...code, source: 'console.log("x".repeat(40000))' }, firstCookie);
    assert.equal(excessive.status, 200);
    const limited = await excessive.json();
    assert.equal(limited.status, 'output-limit');
    assert.ok(Buffer.byteLength(limited.stdout) <= 32768);
    const long = await post('/api/runs', { ...code, source: 'while (true) {}' }, firstCookie);
    assert.equal(long.status, 200);
    assert.equal((await long.json()).status, 'timeout');
  }
  assert.equal((await post('/api/auth/logout', {}, firstCookie)).status, 204);
});
