import assert from 'node:assert/strict';
import { test } from 'node:test';

const endpoint = process.env.DEVPATH_EDGE_DEBUG_URL;
const base = process.env.DEVPATH_TEST_URL;
const delay = () => new Promise(resolve => setTimeout(resolve, 150));

async function poll(check) {
  let error;
  for (let i = 0; i < 80; i++) {
    try {
      const result = await check();
      if (result) return result;
    } catch (caught) { error = caught; }
    await delay();
  }
  if (error) throw error;
  throw new Error('No se alcanzó el estado esperado.');
}

test('prácticas, editor, evaluación y tablero desde un navegador', { skip: !base || !endpoint }, async () => {
  const page = await poll(async () => {
    const tabs = await fetch(new URL('/json/list', endpoint)).then(response => response.json());
    return tabs.find(entry => entry.type === 'page');
  });
  const socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  let id = 0;
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const key = ++id;
    function receive({ data }) {
      const result = JSON.parse(data);
      if (result.id !== key) return;
      socket.removeEventListener('message', receive);
      if (result.error) reject(new Error(result.error.message));
      else resolve(result.result);
    }
    socket.addEventListener('message', receive);
    socket.send(JSON.stringify({ id: key, method, params }));
  });
  async function evaluate(expression) {
    const result = await send('Runtime.evaluate', { expression, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  }
  const wait = expression => poll(() => evaluate('Boolean(' + expression + ')'));
  const navigate = hash => send('Page.navigate', { url: base + '/' + hash });
  try {
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await navigate('#/curso/fundamentos/fundamentos-logica-bucles');
    await wait("document.querySelectorAll('main form input').length === 2");
    await evaluate("{const [a,b]=document.querySelectorAll('main form input');a.value='15';b.value='0';a.form.requestSubmit();}");
    await wait("document.querySelector('main form [role=status]')?.textContent.startsWith('2 de 2')");
    await evaluate("document.querySelector('main section.practice button:last-child').click()");
    await wait("document.querySelector('main section.practice [role=status]')?.textContent.startsWith('Paso 2')");
    await navigate('#/laboratorio');
    await wait("document.querySelector('.cm-editor .cm-content')");
    assert.ok(await evaluate('document.documentElement.scrollWidth <= innerWidth'));
    await navigate('#/evaluacion');
    await wait("document.querySelectorAll('main form input').length === 5");
    await evaluate("{const inputs=[...document.querySelectorAll('main form input')]; ['240','0','A','2','O(n)'].forEach((value,index)=>inputs[index].value=value); inputs[0].form.requestSubmit();}");
    await wait("document.querySelector('main form [role=status]')?.textContent.startsWith('5 de 5')");
    await send('Page.reload');
    await wait("document.querySelector('main p')?.textContent.startsWith('Ya completaste')");
    await navigate('#/profesional');
    await wait("document.querySelectorAll('main select').length === 3");
    await evaluate("{const item=document.querySelector('main select'); item.value='doing'; item.dispatchEvent(new Event('change'));}");
    await wait("document.querySelector('main .grid section:nth-child(2) select')?.value === 'doing'");
    await send('Page.reload');
    await wait("document.querySelector('main .grid section:nth-child(2) select')?.value === 'doing'");
  } finally {
    socket.close();
  }
});
