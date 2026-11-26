import { element as el, link } from './dom.js';
import { projectUrl } from './router.js';

function list(items) {
  const list = el('ul');
  for (const item of items) list.append(el('li', item));
  return list;
}

function section(root, title, items) {
  root.append(el('h2', title), list(items));
}

export function projectCatalog(projects, completed) {
  const root = el('section');
  const grid = el('div', null, { class: 'grid' });
  for (const project of projects) {
    const card = el('article', null, { class: 'card' });
    const done = project.stages.filter(stage => completed.includes(project.id + '/' + stage.id)).length;
    card.append(el('h2', project.title), el('p', project.level + ' · ' + project.technology),
      el('p', project.description), el('p', done + ' de ' + project.stages.length + ' etapas completadas'),
      link('Abrir ' + project.title, projectUrl(project.id), 'button'));
    grid.append(card);
  }
  root.append(el('h1', 'Proyectos guiados'), grid);
  return root;
}

export function projectPage(project, store) {
  const root = el('article', null, { class: 'lesson' });
  root.append(link('Proyectos guiados', '#/proyectos'), el('h1', project.title),
    el('p', project.level + ' · ' + project.technology + ' · ' + project.minutes + ' min'),
    el('p', project.description), el('h2', 'Contexto'), el('p', project.context));
  section(root, 'Objetivos', project.objectives);
  const prerequisites = el('ul');
  for (const item of project.prerequisites) {
    const row = el('li');
    row.append(link(item.label, '#/curso/' + item.course + '/' + item.lesson));
    prerequisites.append(row);
  }
  root.append(el('h2', 'Lecciones recomendadas'), prerequisites);
  section(root, 'Requisitos funcionales', project.requirements);
  section(root, 'Requisitos de calidad', project.quality);
  section(root, 'Historias de usuario', project.stories);
  section(root, 'Criterios de aceptación', project.acceptance);
  section(root, 'Modelo de datos', project.model);
  const tree = el('pre');
  tree.append(el('code', project.structure));
  root.append(el('h2', 'Arquitectura y archivos'), el('p', project.architecture), tree,
    el('h2', 'Etapas de desarrollo'));
  const progress = el('p', null, { role: 'status' });
  function refresh() {
    const done = project.stages.filter(stage => store.state.projectStages.includes(project.id + '/' + stage.id)).length;
    progress.textContent = done + ' de ' + project.stages.length + ' etapas completadas';
  }
  refresh();
  root.append(progress);
  for (const stage of project.stages) {
    const block = el('section', null, { class: 'card project-stage' });
    const id = project.id + '/' + stage.id;
    const label = el('label');
    const checkbox = el('input', null, { type: 'checkbox' });
    checkbox.checked = store.state.projectStages.includes(id);
    checkbox.addEventListener('change', () => {
      store.toggle('projectStages', id);
      refresh();
    });
    label.append(checkbox, ' Marcar como completada: ' + stage.title);
    block.append(el('h3', stage.title), list(stage.tasks), label);
    root.append(block);
  }
  const tests = el('ul');
  for (const test of project.tests) {
    const item = el('li');
    item.append(el('strong', test.input), el('p', test.expected));
    tests.append(item);
  }
  root.append(el('h2', 'Pruebas recomendadas'), tests);
  section(root, 'Entregables', project.deliverables);
  return root;
}
