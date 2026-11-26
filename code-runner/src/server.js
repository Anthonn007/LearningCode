import { timingSafeEqual } from 'node:crypto';
import express from 'express';
import { runJavaScript, validateRun } from './runner.js';

const token = process.env.DEVPATH_RUNNER_TOKEN;
const image = process.env.DEVPATH_RUNNER_IMAGE;
if (!token || token.length < 32 || !image || !/^sha256:[a-f0-9]{64}$/.test(image)) {
  throw new Error('Configura el token interno y el ID local de imagen.');
}

const app = express();
app.disable('x-powered-by');
app.set('query parser', false);
let running = false;
let available = true;
app.post('/internal/runs', (request, response, next) => {
  const provided = Buffer.from(request.get('authorization') ?? '');
  const expected = Buffer.from('Bearer ' + token);
  if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) return response.sendStatus(401);
  next();
}, express.json({ limit: '64kb', inflate: false }), async (request, response) => {
  const run = validateRun(request.body);
  if (!run) return response.status(400).json({ error: 'Envía código JavaScript de hasta 16384 bytes.' });
  if (!available) return response.status(503).json({ error: 'El servicio requiere revisión de contenedores.' });
  if (running) return response.status(429).json({ error: 'Hay otra ejecución en curso.' });
  running = true;
  try {
    const result = await runJavaScript(run.source, image);
    if (result.status === 'cleanup-failed') available = false;
    return response.status(['unavailable', 'cleanup-failed'].includes(result.status) ? 503 : 200).json(result);
  } finally {
    running = false;
  }
});
app.listen(4174, '127.0.0.1');
