import { element as el, button } from './dom.js';

const fields = { lesson: 'completed', exercise: 'exercises', favorite: 'favorites', 'project-stage': 'projectStages' };

export function collectProgress(state) {
  return Object.entries(fields).flatMap(([kind, field]) => state[field].map(contentId => ({ kind, contentId })));
}

export function mergeProgress(state, entries) {
  return Object.fromEntries(Object.entries(fields).map(([kind, field]) => [
    field, [...new Set([...state[field], ...entries.filter(item => item.kind === kind).map(item => item.contentId)])]
  ]));
}

async function api(endpoint, payload) {
  const options = payload === undefined ? {} : {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-DevPath-Request': '1' },
    body: JSON.stringify(payload)
  };
  const response = await fetch('/api/' + endpoint, { ...options, cache: 'no-store' });
  if (!response.ok) {
    const messages = { 400: 'Revisa el formato de los datos.', 401: 'Verifica tus credenciales o vuelve a iniciar sesión.',
      409: 'Ya existe una cuenta con ese correo.', 429: 'Espera un minuto antes de volver a intentarlo.' };
    throw new Error(messages[response.status] ?? 'El servicio de cuentas no está disponible.');
  }
  return response.status === 204 ? null : response.json();
}

export async function accountPage(store) {
  const root = el('section', null, { class: 'lesson' });
  const status = el('p', null, { role: 'status' });
  const controls = el('div', null, { class: 'card practice' });
  root.append(el('h1', 'Mi cuenta'), controls, status);
  let session;
  try {
    const health = await api('health');
    if (!health.accountsEnabled) throw new Error();
    session = await api('auth/session');
  } catch {
    controls.append(el('p', 'Este servidor funciona en modo local. El progreso se guarda en este navegador.'));
    return root;
  }

  function show(email, accountId) {
    controls.replaceChildren();
    if (email) {
      controls.append(el('p', 'Sesión de ' + email),
        el('p', 'Combina las lecciones, ejercicios, favoritos y etapas de proyectos guardados en tu cuenta y en este navegador.'));
      controls.append(button('Sincronizar progreso', async control => {
        control.disabled = true;
        try {
          if (store.state.syncedAccount && store.state.syncedAccount !== accountId) {
            throw new Error('Abre un perfil de navegador distinto para sincronizar otra cuenta.');
          }
          const items = collectProgress(store.state);
          let result = await api('progress');
          for (let index = 0; index < items.length; index += 200) {
            result = await api('progress', items.slice(index, index + 200));
          }
          store.update({ ...mergeProgress(store.state, result), syncedAccount: accountId });
          status.textContent = 'Progreso sincronizado.';
        } catch (error) {
          status.textContent = error.message;
        } finally { control.disabled = false; }
      }), button('Cerrar sesión', async control => {
        control.disabled = true;
        try {
          await api('auth/logout', {});
          show(null);
          status.textContent = 'Sesión cerrada.';
        } catch (error) {
          status.textContent = error.message;
        } finally { control.disabled = false; }
      }));
      return;
    }
    const form = el('form');
    const emailLabel = el('label', 'Correo electrónico');
    const emailInput = el('input', null, { type: 'email', autocomplete: 'email', required: '', maxlength: 256 });
    emailLabel.append(emailInput);
    const passwordLabel = el('label', 'Contraseña');
    const password = el('input', null, { type: 'password', autocomplete: 'current-password', required: '', maxlength: 128 });
    passwordLabel.append(password);
    const actions = el('div', null, { class: 'actions' });
    actions.append(el('button', 'Iniciar sesión', { type: 'submit', value: 'login' }),
      el('button', 'Crear cuenta', { type: 'submit', value: 'register' }));
    form.append(emailLabel, passwordLabel, el('p', 'Para crear una cuenta, usa al menos 12 caracteres.'), actions);
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const action = event.submitter?.value ?? 'login';
      for (const control of actions.children) control.disabled = true;
      try {
        const data = await api('auth/' + action, { email: emailInput.value.trim(), password: password.value });
        password.value = '';
        show(data.email, data.id);
        status.textContent = 'Sesión iniciada.';
      } catch (error) {
        status.textContent = error.message;
      } finally {
        for (const control of actions.children) control.disabled = false;
      }
    });
    controls.append(form);
  }
  show(session.email, session.id);
  return root;
}
