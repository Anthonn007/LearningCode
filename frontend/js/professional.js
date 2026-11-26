import { element as el, disclosure } from './dom.js';

const states = { todo: 'Por hacer', doing: 'En curso', done: 'Terminados' };

export function professionalPage({ content, tickets }, store) {
  const root = el('section');
  root.append(el('h1', 'Formación profesional'));
  for (const [heading, items] of content) {
    root.append(el('h2', heading));
    for (const [title, question, answer] of items) {
      const body = el('div');
      body.append(el('p', question), disclosure('Ver respuesta orientativa', el('p', answer)));
      const panel = disclosure(title, body);
      panel.className = 'card';
      root.append(panel);
    }
  }
  root.append(el('h2', 'Simulador laboral'));
  const grid = el('div', null, { class: 'grid' });
  const lanes = {};
  for (const [key, title] of Object.entries(states)) {
    const lane = el('section', null, { class: 'card' });
    lane.append(el('h3', title));
    lanes[key] = lane;
    grid.append(lane);
  }
  root.append(grid);
  for (const ticket of tickets) {
    const item = el('article');
    const label = el('label', 'Estado de ' + ticket.title + ' ');
    const select = el('select');
    for (const [value, title] of Object.entries(states)) select.append(el('option', title, { value }));
    select.value = store.state.tickets[ticket.id] ?? 'todo';
    label.append(select);
    item.append(el('h4', ticket.title), el('p', ticket.criteria), label);
    lanes[select.value].append(item);
    select.addEventListener('change', () => {
      store.update({ tickets: { ...store.state.tickets, [ticket.id]: select.value } });
      lanes[select.value].append(item);
      select.focus();
    });
  }
  return root;
}
