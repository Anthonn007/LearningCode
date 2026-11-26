import { storageKey } from './config.js';

export function createStore(storage, warn) {
  const fresh = { completed: [], exercises: [], favorites: [], projectStages: [], tickets: {}, syncedAccount: null, last: null, theme: 'dark' };
  let state = fresh;
  try {
    const saved = JSON.parse(storage().getItem(storageKey) ?? 'null');
    if (saved && typeof saved === 'object') {
      for (const field of ['completed', 'exercises', 'favorites', 'projectStages']) {
        if (Array.isArray(saved[field])) fresh[field] = saved[field].filter(id => typeof id === 'string');
      }
      if (saved.tickets && typeof saved.tickets === 'object' && !Array.isArray(saved.tickets)) {
        fresh.tickets = Object.fromEntries(Object.entries(saved.tickets).filter(([, status]) => ['todo', 'doing', 'done'].includes(status)));
      }
      if (typeof saved.syncedAccount === 'string') fresh.syncedAccount = saved.syncedAccount;
      if (typeof saved.last === 'string') fresh.last = saved.last;
      if (saved.theme === 'light') fresh.theme = 'light';
    }
  } catch {
    warn('El progreso está disponible durante esta sesión.');
  }
  return {
    get state() { return state; },
    update(changes) {
      state = { ...state, ...changes };
      try {
        storage().setItem(storageKey, JSON.stringify(state));
      } catch {
        warn('El navegador no pudo guardar los cambios para la próxima visita.');
      }
    },
    toggle(field, id) {
      const items = state[field];
      this.update({ [field]: items.includes(id) ? items.filter(item => item !== id) : [...items, id] });
      return state[field].includes(id);
    }
  };
}
