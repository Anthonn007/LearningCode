import { brand, levels } from './config.js';
import { createStore } from './store.js';
import { loadCourses, loadLesson, loadResource } from './content.js';
import { glossary, glossaryUrl, comparison, pathsPage } from './resources.js';
import { element as el, link, button, disclosure, renderMarkdown } from './dom.js';
import { currentRoute, courseUrl, lessonUrl, projectUrl, assessmentUrl } from './router.js';
import { projectCatalog, projectPage } from './projects.js';
import { practiceView, traceView, scratchpad } from './practice.js';
import { professionalPage } from './professional.js';
import { accountPage } from './account.js';
import { labPage, mountLabEditor } from './lab.js';

const main = document.querySelector('main');
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
const menu = document.querySelector('#menu');
const sidebar = document.querySelector('#sidebar');
const theme = document.querySelector('#theme');
const status = document.querySelector('#status');
let statusTimer;
function notify(message) {
  status.textContent = message;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { status.textContent = ''; }, 4500);
}

const store = createStore(() => window.localStorage, notify);
document.querySelector('#brand').textContent = brand;
function applyTheme() {
  document.documentElement.dataset.theme = store.state.theme;
  theme.textContent = store.state.theme === 'dark' ? 'Modo claro' : 'Modo oscuro';
}
applyTheme();
theme.addEventListener('click', () => {
  store.update({ theme: store.state.theme === 'dark' ? 'light' : 'dark' });
  applyTheme();
});
function showMenu(open) {
  sidebar.hidden = !open;
  document.body.classList.toggle('menu-closed', !open);
  menu.setAttribute('aria-expanded', String(open));
}
const compact = matchMedia('(max-width: 48rem)');
showMenu(!compact.matches);
compact.addEventListener('change', event => showMenu(!event.matches));
menu.addEventListener('click', () => showMenu(sidebar.hidden));

const courses = loadCourses();
const allLessons = course => course.modules.flatMap(module => module.lessons);
const lessonLink = (course, lesson, className) => link(lesson.title, lessonUrl(course, lesson), className);

function heading(title, description) {
  const fragment = document.createDocumentFragment();
  fragment.append(el('h1', title));
  if (description) fragment.append(el('p', description, { class: 'muted' }));
  return fragment;
}

function catalog(collection) {
  const grid = el('div', null, { class: 'grid' });
  for (const course of collection.filter(course => course.id !== 'fundamentos')) {
    const card = el('section', null, { class: 'card' });
    card.append(el('h3', course.title), el('p', course.description),
      link('Ver plan de ' + course.title, courseUrl(course), 'button'));
    grid.append(card);
  }
  return grid;
}

function home(collection) {
  const root = document.createDocumentFragment();
  const hero = el('section', null, { class: 'hero' });
  hero.append(heading('Aprende a programar desde cero', 'Practica cómo analizar problemas, diseñar soluciones y escribir código con ejemplos en español.'));
  const actions = el('div', null, { class: 'actions' });
  actions.append(link('Empezar por fundamentos', '#/curso/fundamentos', 'button primary'),
    link('Explorar cursos', '#/cursos', 'button'), link('Ver rutas de aprendizaje', '#/rutas', 'button'));
  hero.append(actions);
  root.append(hero, el('h2', 'Cursos disponibles'), catalog(collection),
    el('h2', 'Proyectos guiados'), link('Explorar proyectos', '#/proyectos', 'button'),
    el('h2', 'Laboratorio'), link('Abrir laboratorio', '#/laboratorio', 'button'));
  return root;
}

function dashboard(collection) {
  const root = heading('Mi aprendizaje', 'El progreso se guarda en este navegador.');
  const entries = collection.flatMap(course => allLessons(course).map(lesson => ({ course, lesson })));
  const recent = entries.find(({ lesson }) => lesson.id === store.state.last);
  root.append(el('h2', 'Continuar aprendiendo'), recent
    ? lessonLink(recent.course, recent.lesson, 'button primary')
    : link('Empezar por fundamentos', '#/curso/fundamentos', 'button primary'));
  root.append(link('Abrir evaluación de Fundamentos', '#/evaluacion', 'button'), el('h2', 'Progreso por curso'));
  const grid = el('div', null, { class: 'grid' });
  for (const course of collection) {
    const lessons = allLessons(course);
    const done = lessons.filter(lesson => store.state.completed.includes(lesson.id)).length;
    if (!done && recent?.course !== course && !lessons.some(lesson => store.state.exercises.includes(lesson.id))) continue;
    const card = el('section', null, { class: 'card' });
    const label = done + ' de ' + lessons.length + ' lecciones publicadas completadas';
    const title = el('h3');
    title.append(link(course.title, courseUrl(course)));
    card.append(title, el('p', label), el('progress', null, { value: done, max: lessons.length, 'aria-label': course.title + ', ' + label }));
    grid.append(card);
  }
  root.append(grid.childElementCount ? grid : el('p', 'Todavía no has iniciado un curso.'));
  const count = entries.filter(({ lesson }) => store.state.exercises.includes(lesson.id)).length;
  root.append(el('p', 'Ejercicios completados: ' + count), el('h2', 'Favoritos'));
  const favorites = entries.filter(({ lesson }) => store.state.favorites.includes(lesson.id));
  if (favorites.length) {
    const list = el('ul');
    for (const { course, lesson } of favorites) {
      const item = el('li');
      item.append(lessonLink(course, lesson));
      list.append(item);
    }
    root.append(list);
  } else root.append(el('p', 'Todavía no has guardado lecciones.'));
  return root;
}

function coursePage(course, collection, selectedModule) {
  const root = heading(course.title, course.description);
  if (course.prerequisites.length) {
    const prerequisites = el('p', 'Antes de empezar, recomendamos ');
    course.prerequisites.forEach((id, index) => {
      const prerequisite = collection.find(item => item.id === id);
      if (index) prerequisites.append(', ');
      prerequisites.append(link(prerequisite.title, courseUrl(prerequisite)));
    });
    root.append(prerequisites);
  }
  for (const level of course.levels) {
    if (course.levels.length > 1) root.append(el('h2', levels[level]));
    for (const module of course.modules.filter(module => module.level === level)) {
      const list = el('ul');
      for (const lesson of module.lessons) {
        const item = el('li');
        item.append(lessonLink(course, lesson));
        if (store.state.completed.includes(lesson.id)) item.append(' · Completada');
        list.append(item);
      }
      const body = el('div');
      if (list.childElementCount) body.append(list);
      if (module.assessment) body.append(link(module.assessment.title, assessmentUrl(module.assessment.id), 'button'));
      if (module.topics.length) body.append(el('p', 'Temario planificado · ' + module.topics.join(' · ')));
      const panel = disclosure(module.title + (module.lessons.length ? '' : ' · Planificado'), body);
      panel.open = selectedModule ? module.id === selectedModule : module.lessons.length > 0;
      if (module.id === selectedModule) panel.dataset.selectedModule = '';
      root.append(panel);
    }
  }
  return root;
}

function toggleButton(field, id, labels, className) {
  const label = active => labels[Number(active)];
  const node = button(label(store.state[field].includes(id)), control => {
    const active = store.toggle(field, id);
    control.textContent = label(active);
    control.setAttribute('aria-pressed', String(active));
  }, className);
  node.setAttribute('aria-pressed', String(store.state[field].includes(id)));
  return node;
}

async function copy(value) {
  try {
    await navigator.clipboard.writeText(value);
    notify('Código copiado.');
  } catch {
    notify('Selecciona el código y cópialo con el teclado.');
  }
}

async function lessonPage(course, lesson) {
  const source = await loadLesson(course, lesson);
  const root = el('div', null, { class: 'lesson' });
  root.append(link(course.title, courseUrl(course)), heading(lesson.title, levels[lesson.level] + ' · ' + lesson.estimatedMinutes + ' min'),
    renderMarkdown(source, copy));
  const exercise = el('section', null, { class: 'card' });
  exercise.append(el('h2', 'Ejercicio'), el('p', lesson.exercise.prompt),
    disclosure('Ver pista', el('p', lesson.exercise.hint)), disclosure('Ver solución', el('p', lesson.exercise.solution)),
    toggleButton('exercises', lesson.id, ['Marcar ejercicio como resuelto', 'Ejercicio resuelto']));
  root.append(exercise);
  const practices = await loadResource('practice.json');
  const practice = practices[lesson.id];
  if (practice) {
    if (practice.trace) root.append(traceView(practice.trace));
    root.append(practiceView(practice, () => {
      if (!store.state.exercises.includes(lesson.id)) store.toggle('exercises', lesson.id);
      const control = exercise.querySelector('button');
      control.textContent = 'Ejercicio resuelto';
      control.setAttribute('aria-pressed', 'true');
    }));
  }
  root.append(scratchpad(() => window.localStorage, lesson.id));
  if (lesson.terms?.length) {
    const terms = await loadResource('glossary.json');
    const links = el('div', null, { class: 'actions' });
    for (const id of lesson.terms) {
      const term = terms.find(item => item.id === id);
      links.append(link(term.title, glossaryUrl(id)));
    }
    root.append(el('h2', 'Conceptos en el glosario'), links);
  }
  const actions = el('div', null, { class: 'actions' });
  actions.append(toggleButton('completed', lesson.id, ['Completar lección', 'Lección completada'], 'primary'),
    toggleButton('favorites', lesson.id, ['Guardar en favoritos', 'Guardada en favoritos']));
  const sequence = allLessons(course);
  const index = sequence.indexOf(lesson);
  if (sequence[index - 1]) actions.append(link('Lección anterior', lessonUrl(course, sequence[index - 1]), 'button'));
  if (sequence[index + 1]) actions.append(link('Siguiente lección', lessonUrl(course, sequence[index + 1]), 'button'));
  const module = course.modules.find(item => item.assessment && item.lessons.at(-1) === lesson);
  if (module) actions.append(link('Abrir evaluación del nivel', assessmentUrl(module.assessment.id), 'button'));
  root.append(actions);
  return root;
}

let revision = 0;
async function render() {
  const version = ++revision;
  const route = currentRoute();
  main.replaceChildren(el('p', 'Cargando contenido…'));
  let view;
  let visited;
  try {
    const collection = await courses;
    const course = collection.find(item => item.id === route.courseId);
    const lesson = course && allLessons(course).find(item => item.id === route.lessonId);
    if (route.page === 'home') view = home(collection);
    else if (route.page === 'dashboard') view = dashboard(collection);
    else if (route.page === 'catalog') {
      view = heading('Catálogo de cursos', 'Consulta los planes y abre las lecciones publicadas.');
      view.append(catalog(collection));
    } else if (route.page === 'glossary') view = glossary(await loadResource('glossary.json'), route.term);
    else if (route.page === 'comparison') view = comparison(await loadResource('comparison.json'), collection);
    else if (route.page === 'paths') view = pathsPage(await loadResource('paths.json'), collection, store.state.completed);
    else if (route.page === 'assessment') {
      const fundamentals = { id: 'fundamentos', title: 'Evaluación de Fundamentos', file: 'assessment.json' };
      const published = collection.flatMap(course => course.modules.flatMap(module => module.assessment
        ? [{ ...module.assessment, course }] : []));
      const assessment = route.assessmentId ? published.find(item => item.id === route.assessmentId) : fundamentals;
      if (!assessment) {
        view = heading('Evaluación no encontrada');
        view.append(link('Volver a cursos', '#/cursos', 'button'));
      } else {
        const exam = await loadResource(assessment.file);
        const key = 'evaluacion-' + assessment.id;
        const completedText = 'Ya completaste esta evaluación.';
        const prepared = el('section', null, { class: 'lesson' });
        const status = el('p', store.state.exercises.includes(key) ? completedText
          : 'Comprueba lo aprendido con los casos de esta evaluación.', { role: 'status' });
        prepared.append(el('h1', assessment.title), status,
          practiceView(exam, () => {
            if (!store.state.exercises.includes(key)) store.toggle('exercises', key);
            status.textContent = completedText;
          }, 'Casos de evaluación'));
        const actions = el('div', null, { class: 'actions' });
        if (assessment.course) actions.append(link('Volver al curso', courseUrl(assessment.course), 'button'));
        if (assessment.project) actions.append(link('Abrir proyecto guiado', projectUrl(assessment.project), 'button primary'));
        prepared.append(actions);
        view = prepared;
      }
    }
    else if (route.page === 'lab') view = await labPage();
    else if (route.page === 'account') view = await accountPage(store);
    else if (route.page === 'professional') view = professionalPage(await loadResource('professional.json'), store);
    else if (route.page === 'projects') {
      const projects = await loadResource('projects.json');
      const project = projects.find(entry => entry.id === route.projectId);
      if (!route.projectId) view = projectCatalog(projects, store.state.projectStages);
      else if (project) view = projectPage(project, store);
      else {
        view = heading('Proyecto no encontrado');
        view.append(link('Volver a proyectos', '#/proyectos', 'button'));
      }
    }
    else if (route.page === 'course' && course && (!route.moduleId || course.modules.some(module => module.id === route.moduleId))) {
      view = coursePage(course, collection, route.moduleId);
    }
    else if (route.page === 'lesson' && lesson) {
      view = await lessonPage(course, lesson);
      visited = lesson.id;
    } else {
      view = heading('Página no encontrada');
      view.append(link('Ir al inicio', '#/', 'button'));
    }
  } catch {
    view = heading('No se pudo cargar el contenido', 'Recarga la página para volver a intentarlo.');
    view.append(button('Recargar', () => location.reload()));
  }
  if (version !== revision) return;
  if (visited && visited !== store.state.last) store.update({ last: visited });
  main.replaceChildren(view);
  if (route.page === 'lab') mountLabEditor(view, main);
  document.title = main.querySelector('h1').textContent + ' | ' + brand;
  const active = route.page === 'home' ? '#/' : ['dashboard', 'assessment'].includes(route.page) ? '#/dashboard'
    : route.page === 'glossary' ? '#/glosario'
    : route.page === 'comparison' ? '#/comparador'
    : route.page === 'paths' ? '#/rutas'
    : route.page === 'lab' ? '#/laboratorio'
    : route.page === 'account' ? '#/cuenta'
    : route.page === 'professional' ? '#/profesional'
    : route.page === 'projects' ? '#/proyectos'
    : route.courseId === 'fundamentos' ? '#/curso/fundamentos' : '#/cursos';
  for (const item of sidebar.querySelectorAll('a')) {
    if (item.getAttribute('href') === active && route.page !== 'missing') item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
  if (version > 1) main.focus();
  main.querySelector('[data-selected-module]')?.scrollIntoView({ block: 'nearest' });
}
window.addEventListener('hashchange', () => {
  if (compact.matches) showMenu(false);
  render();
});
render();
