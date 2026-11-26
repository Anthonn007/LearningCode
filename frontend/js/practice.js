import { element as el, button } from './dom.js';

export function normalizeAnswer(value) {
  return value.trim().replace(/\s+/g, ' ').toLocaleLowerCase('es');
}

export function checkAnswers(cases, values) {
  return cases.map((item, index) => normalizeAnswer(values[index]) === normalizeAnswer(item.expected));
}

export function practiceView(practice, onPass, title = 'Práctica interactiva') {
  const form = el('form', null, { class: 'card practice' });
  form.append(el('h2', title), el('p', practice.prompt));
  const fields = practice.cases.map(item => {
    const label = el('label', item.input);
    const input = el('input', null, { type: 'text', required: '', autocomplete: 'off' });
    const feedback = el('span', null, { 'aria-live': 'polite' });
    label.append(input);
    form.append(label, feedback);
    return { input, feedback };
  });
  const submit = el('button', 'Comprobar respuestas', { type: 'submit', class: 'primary' });
  const summary = el('p', null, { role: 'status' });
  form.append(submit, summary);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const results = checkAnswers(practice.cases, fields.map(field => field.input.value));
    fields.forEach(({ input, feedback }, i) => {
      input.setAttribute('aria-invalid', String(!results[i]));
      feedback.textContent = results[i] ? 'Correcta' : 'Revisa este caso.';
    });
    const correct = results.filter(Boolean).length;
    summary.textContent = correct + ' de ' + results.length + ' respuestas correctas.';
    if (results.every(Boolean)) onPass();
  });
  return form;
}

export function traceView(trace) {
  const figure = el('section', null, { class: 'card practice' });
  const state = el('p', null, { role: 'status' });
  const detail = el('pre');
  let step = 0;
  const back = button('Anterior', () => { step--; refresh(); });
  const next = button('Siguiente', () => { step++; refresh(); });
  const controls = el('div', null, { class: 'actions' });
  controls.append(back, next);
  function refresh() {
    state.textContent = 'Paso ' + (step + 1) + ' de ' + trace.steps.length;
    detail.textContent = trace.steps[step];
    back.disabled = step === 0;
    next.disabled = step === trace.steps.length - 1;
  }
  figure.append(el('h2', trace.title), state, detail, controls);
  refresh();
  return figure;
}

export function scratchpad(storage, id) {
  const key = 'devpath-draft:' + id;
  const section = el('details', null, { class: 'card practice' });
  const label = el('label', 'Borrador de código o pseudocódigo');
  const editor = el('textarea', null, { rows: 8, spellcheck: 'false', autocapitalize: 'off' });
  const status = el('p', null, { role: 'status' });
  try { editor.value = storage().getItem(key) ?? ''; } catch { status.textContent = 'El almacenamiento local no está disponible.'; }
  editor.addEventListener('input', () => {
    try {
      storage().setItem(key, editor.value);
      status.textContent = 'Borrador guardado.';
    } catch { status.textContent = 'No se pudo guardar el borrador.'; }
  });
  label.append(editor);
  section.append(el('summary', 'Abrir editor de borrador'), label, status);
  return section;
}
