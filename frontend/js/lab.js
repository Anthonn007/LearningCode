import { element as el } from './dom.js';

export async function labPage() {
  const root = el('section', null, { class: 'lesson' });
  root.append(el('h1', 'Laboratorio JavaScript'));
  let enabled = false;
  try {
    const response = await fetch('/api/health', { cache: 'no-store' });
    enabled = response.ok && (await response.json()).runnerEnabled;
  } catch { /* The static site has no run endpoint. */ }
  const status = el('p', null, { role: 'status' });
  const form = el('form', null, { class: 'practice' });
  const label = el('label', 'Código JavaScript');
  const editor = el('textarea', 'console.log(150 * 3);', { rows: 10, spellcheck: 'false', maxlength: 16384 });
  label.append(editor);
  const editorHost = el('div');
  editorHost.className = 'lab-editor';
  const submit = el('button', 'Ejecutar', { type: 'submit', class: 'primary' });
  submit.disabled = !enabled;
  const output = el('pre');
  output.hidden = true;
  form.append(label, editorHost, submit, status, output);
  root.append(form);
  status.textContent = enabled ? 'Inicia sesión en Mi cuenta para ejecutar código.' : 'La ejecución remota está deshabilitada en este servidor.';
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!enabled || submit.disabled) return;
    submit.disabled = true;
    output.hidden = true;
    status.textContent = 'Ejecutando…';
    try {
      const response = await fetch('/api/runs', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language: 'javascript', source: editor.value })
      });
      const errors = { 400: 'Revisa el tamaño y contenido del código.', 401: 'Inicia sesión en Mi cuenta.',
        429: 'Espera antes de ejecutar de nuevo.', 503: 'El servicio de ejecución no está disponible.' };
      if (!response.ok) throw new Error(errors[response.status] ?? 'No se pudo ejecutar.');
      const result = await response.json();
      const labels = { ok: 'Ejecución completada.', timeout: 'Se agotó el tiempo.',
        'output-limit': 'Se alcanzó el límite de salida.', 'runtime-error': 'Error de ejecución.' };
      status.textContent = labels[result.status] ?? 'Ejecución finalizada.';
      output.textContent = [result.stdout, result.stderr].filter(Boolean).join('\n');
      output.hidden = !output.textContent;
    } catch (error) {
      status.textContent = error.message;
    } finally { submit.disabled = false; }
  });
  return root;
}

export async function mountLabEditor(root, main) {
  try {
    const module = await import('../assets/vendor/editor.js');
    if (!root.isConnected) return;
    const dispose = module.attachEditor(root.querySelector('textarea'), root.querySelector('.lab-editor'));
    const observer = new MutationObserver(() => {
      if (root.isConnected) return;
      observer.disconnect();
      dispose();
    });
    observer.observe(main, { childList: true });
  } catch { /* The default textarea remains usable. */ }
}
