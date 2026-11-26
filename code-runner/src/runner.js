import { execFile, spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { promisify } from 'node:util';

const docker = promisify(execFile);
const maxOutput = 32_768;
const maxSource = 16_384;
const attachTimeoutMs = 25_000;

export function validateRun(body) {
  if (body?.language !== 'javascript' || typeof body.source !== 'string' ||
      !body.source.trim() || Buffer.byteLength(body.source) > maxSource) return null;
  return { source: body.source };
}

async function remove(name) {
  try {
    await docker('docker', ['rm', '--force', name], { timeout: 8_000, windowsHide: true });
    return true;
  } catch {
    return false;
  }
}

export function runJavaScript(source, image) {
  if (!/^sha256:[a-f0-9]{64}$/.test(image)) throw new Error('Se requiere el ID local de una imagen Docker.');
  return execute(source, image);
}

async function execute(source, image) {
  const name = 'devpath-' + randomUUID();
  const args = ['create', '--pull=never', '--name', name,
    '--network=none', '--read-only', '--cap-drop=ALL', '--security-opt=no-new-privileges',
    '--memory=128m', '--memory-swap=128m', '--cpus=0.5', '--pids-limit=32',
    '--user=65534:65534', '--log-driver=none', '--entrypoint=/usr/bin/timeout', image,
    '--kill-after=1s', '6s', 'node', '--input-type=module', '--eval',
    "await import('data:text/javascript;base64,' + process.argv[1])", '--', Buffer.from(source).toString('base64')];
  try {
    await docker('docker', args, { windowsHide: true, timeout: 12_000, maxBuffer: 4096 });
  } catch {
    await remove(name);
    return { status: 'unavailable', stdout: '', stderr: '' };
  }
  const result = await attach(name);
  if (!await remove(name)) return { status: 'cleanup-failed', stdout: '', stderr: '' };
  return result;
}

function attach(name) {
  return new Promise(resolve => {
    const child = spawn('docker', ['start', '--attach', name], { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
    const output = { stdout: [], stderr: [] };
    let size = 0;
    let forced;
    let settled = false;
    function finish(status) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ status, stdout: Buffer.concat(output.stdout).toString('utf8'),
        stderr: Buffer.concat(output.stderr).toString('utf8') });
    }
    function stop(status) {
      forced ??= status;
      child.kill();
      finish(forced);
    }
    const timer = setTimeout(() => stop('unavailable'), attachTimeoutMs);
    function capture(channel, chunk) {
      if (settled) return;
      const remaining = maxOutput - size;
      output[channel].push(chunk.subarray(0, remaining));
      size += Math.min(chunk.length, remaining);
      if (chunk.length > remaining) stop('output-limit');
    }
    child.stdout.on('data', chunk => capture('stdout', chunk));
    child.stderr.on('data', chunk => capture('stderr', chunk));
    child.once('error', () => finish('unavailable'));
    child.once('close', code => finish(forced ?? (code === 0 ? 'ok' : code === 124 ? 'timeout' : 'runtime-error')));
  });
}
