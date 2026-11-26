import { element as el, link, disclosure } from './dom.js';
import { courseUrl, projectUrl } from './router.js';

const fold = text => text.toLocaleLowerCase('es').normalize('NFD').replace(/\p{Diacritic}/gu, '');
export const glossaryUrl = id => '#/glosario/' + id;

export function glossary(terms, selected) {
  const root = el('section');
  root.append(el('h1', 'Glosario técnico'));
  const label = el('label', 'Buscar un término ');
  const input = el('input', null, { type: 'search' });
  label.append(input);
  const results = el('div');
  root.append(label, results);
  const entries = terms.map(term => {
    const body = el('div');
    body.append(el('p', term.plain), el('h3', 'Definición técnica'), el('p', term.technical),
      el('h3', 'Ejemplo'), el('p', term.example), el('h3', 'En el trabajo'), el('p', term.work));
    const related = el('div', null, { class: 'actions' });
    for (const id of term.related) {
      const entry = terms.find(candidate => candidate.id === id);
      related.append(link(entry.title, glossaryUrl(id)));
    }
    body.append(el('h3', 'Términos relacionados'), related);
    const details = disclosure(term.title, body);
    details.open = term.id === selected;
    details.className = 'card';
    return { details, term };
  });
  function filter() {
    const query = fold(input.value.trim());
    const visible = entries.filter(({ term }) => fold(term.title + ' ' + term.plain).includes(query));
    if (selected && !query) visible.sort((a, b) => Number(b.term.id === selected) - Number(a.term.id === selected));
    results.replaceChildren(...visible.map(({ details }) => details));
    if (!visible.length) results.append(el('p', 'No encontramos términos para esa búsqueda.', { role: 'status' }));
  }
  input.addEventListener('input', filter);
  filter();
  return root;
}

export function comparison(concepts, courses) {
  const root = el('section');
  root.append(el('h1', 'Comparador'));
  const label = el('label', 'Concepto ');
  const select = el('select');
  concepts.forEach((concept, i) => select.append(el('option', concept.title, { value: i })));
  label.append(select);
  const explanation = el('p');
  const options = el('fieldset');
  const results = el('div', null, { class: 'grid' });
  const choices = new Set(['csharp', 'javascript']);
  root.append(label, explanation, options, results);
  function refresh() {
    const concept = concepts[Number(select.value)];
    const selected = concept.examples.filter(example => choices.has(example.course));
    if (selected.length < 2) {
      results.replaceChildren(el('p', 'Selecciona al menos dos tecnologías.', { role: 'status' }));
      return;
    }
    results.replaceChildren(...selected.map(example => {
      const card = el('section', null, { class: 'card' });
      const pre = el('pre');
      pre.append(el('code', example.code));
      card.append(el('h2', courses.find(course => course.id === example.course).title), pre, el('p', example.note));
      return card;
    }));
  }
  function configure() {
    const concept = concepts[Number(select.value)];
    explanation.textContent = concept.description + ' Los ejemplos muestran el fragmento relevante para cada tecnología.';
    options.replaceChildren(el('legend', 'Tecnologías'));
    for (const example of concept.examples) {
      const choice = el('label');
      const checkbox = el('input', null, { type: 'checkbox' });
      checkbox.checked = choices.has(example.course);
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) choices.add(example.course);
        else choices.delete(example.course);
        refresh();
      });
      choice.append(checkbox, courses.find(course => course.id === example.course).title);
      options.append(choice);
    }
    refresh();
  }
  select.addEventListener('change', configure);
  configure();
  return root;
}

export function pathsPage(paths, courses, completed) {
  const root = el('section');
  root.append(el('h1', 'Rutas de aprendizaje'),
    el('p', 'Sigue los pasos en orden o abre el tema que necesites. El progreso cuenta las lecciones publicadas.'));
  function findCourse(id) { return courses.find(course => course.id === id); }
  for (const path of paths) {
    const body = el('div');
    const steps = el('ol', null, { class: 'path-steps' });
    if (path.prerequisites.length) {
      const recommended = el('div', 'Conocimientos recomendados');
      const links = el('div', null, { class: 'actions' });
      for (const id of path.prerequisites) {
        const course = findCourse(id);
        links.append(link(course.title, courseUrl(course)));
      }
      recommended.append(links);
      body.append(recommended);
    }
    const ids = new Set();
    for (const step of path.steps) {
      const item = el('li');
      if (step.project) item.append(link(step.title, projectUrl(step.project)));
      else if (step.module && step.courses.length === 1) {
        const course = findCourse(step.courses[0]);
        item.append(link(step.title, courseUrl(course) + '/modulo/' + step.module));
      } else if (step.courses.length === 1) {
        const course = findCourse(step.courses[0]);
        item.append(link(step.title, courseUrl(course)));
      } else if (step.courses.length) {
        const choices = el('div', null, { class: 'actions' });
        for (const id of step.courses) {
          const course = findCourse(id);
          choices.append(link(course.title, courseUrl(course)));
        }
        item.append(step.title, choices);
      } else item.append(step.title, ' · Planificado');
      if (step.courses.length === 1) {
        const modules = findCourse(step.courses[0]).modules;
        const lessons = modules.filter(module => !step.module || module.id === step.module).flatMap(module => module.lessons);
        for (const lesson of lessons) ids.add(lesson.id);
      }
      steps.append(item);
    }
    const done = [...ids].filter(id => completed.includes(id)).length;
    body.append(el('p', done + ' de ' + ids.size + ' lecciones publicadas en los pasos comunes completadas.'), steps);
    const details = disclosure(path.title, body);
    details.className = 'card';
    root.append(details);
  }
  return root;
}
