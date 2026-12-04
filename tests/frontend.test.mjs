import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createStore } from '../frontend/js/store.js';
import { currentRoute } from '../frontend/js/router.js';

const base = new URL('../frontend/content/', import.meta.url);
const json = async url => JSON.parse(await readFile(url, 'utf8'));

test('el catálogo contiene los ocho cursos y fundamentos con sus lecciones', async () => {
  const paths = await json(new URL('catalog.json', base));
  const expected = ['fundamentos', 'csharp', 'cpp', 'javascript', 'sql', 'dart', 'php', 'react', 'nodejs'];
  const seen = new Set();
  const catalog = [];
  for (const path of paths) {
    const url = new URL(path, base);
    const course = await json(url);
    catalog.push(course.id);
    const lessons = course.modules.flatMap(module => module.lessons);
    assert.ok(lessons.length >= (course.id === 'fundamentos' ? 3 : 2));
    for (const lesson of lessons) {
      assert.ok(!seen.has(lesson.id));
      seen.add(lesson.id);
      assert.ok(lesson.exercise.prompt && lesson.exercise.hint && lesson.exercise.solution);
      assert.match(await readFile(new URL(lesson.contentFile, url), 'utf8'), /Ejemplo paso a paso/);
    }
  }
  assert.deepEqual(catalog.sort(), expected.sort());
});

test('rutas principales, lecciones y rutas desconocidas', () => {
  for (const [hash, page] of [['#/', 'home'], ['#/dashboard', 'dashboard'], ['#/cursos', 'catalog'],
    ['#/curso/sql', 'course'], ['#/curso/sql/sql-introduccion', 'lesson'], ['#/otra', 'missing']]) {
    globalThis.location = { hash };
    assert.equal(currentRoute().page, page);
  }
});

test('persiste progreso, última visita y tema y permite revertir el progreso', () => {
  const values = new Map();
  const storage = () => ({ getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) });
  const warn = message => assert.fail(message);
  const id = 'fundamentos-que-es-programar';
  const first = createStore(storage, warn);
  assert.equal(first.toggle('completed', id), true);
  first.update({ last: id, theme: 'light' });
  const second = createStore(storage, warn);
  assert.deepEqual(second.state.completed, [id]);
  assert.equal(second.state.last, id);
  assert.equal(second.state.theme, 'light');
  assert.equal(second.toggle('completed', id), false);
});

test('glosario, comparador y rutas referencian contenido publicado', async () => {
  const catalog = await json(new URL('catalog.json', base));
  const courses = await Promise.all(catalog.map(path => json(new URL(path, base))));
  const byId = new Map(courses.map(course => [course.id, course]));
  const terms = await json(new URL('glossary.json', base));
  const termIds = new Set(terms.map(term => term.id));
  assert.equal(termIds.size, terms.length);
  for (const term of terms) for (const id of term.related) assert.ok(termIds.has(id), id);
  const logic = byId.get('fundamentos').modules.find(module => module.id === 'logica');
  assert.equal(logic.lessons.length, 4);
  const structures = byId.get('fundamentos').modules.find(module => module.id === 'module-03');
  assert.equal(structures.lessons.length, 7);
  assert.equal(structures.topics.length, 0);
  const algorithms = byId.get('fundamentos').modules.find(module => module.id === 'module-04');
  assert.equal(algorithms.lessons.length, 6);
  assert.equal(algorithms.topics.length, 0);
  const paradigms = byId.get('fundamentos').modules.find(module => module.id === 'module-05');
  assert.equal(paradigms.lessons.length, 5);
  assert.equal(paradigms.topics.length, 0);
  const objects = byId.get('fundamentos').modules.find(module => module.id === 'module-06');
  assert.equal(objects.lessons.length, 5);
  assert.equal(objects.topics.length, 0);
  const problemSolving = byId.get('fundamentos').modules.find(module => module.id === 'module-07');
  assert.equal(problemSolving.lessons.length, 5);
  assert.equal(problemSolving.topics.length, 0);
  assert.equal(byId.get('fundamentos').modules.filter(module => module.lessons.length).length, 7);
  for (const course of courses) for (const module of course.modules) for (const lesson of module.lessons) {
    if (lesson.terms === undefined) continue;
    assert.ok(lesson.terms.length);
    for (const id of lesson.terms) assert.ok(termIds.has(id), id);
  }
  const paths = await json(new URL('paths.json', base));
  assert.equal(paths.length, 8);
  assert.ok(paths[0].steps.some(step => step.module === structures.id && step.courses.includes('fundamentos')));
  const structuresIndex = paths[0].steps.findIndex(step => step.module === structures.id);
  assert.equal(paths[0].steps[structuresIndex + 1].module, algorithms.id);
  assert.deepEqual(paths[0].steps[structuresIndex + 1].courses, ['fundamentos']);
  assert.equal(paths[0].steps[structuresIndex + 2].module, paradigms.id);
  assert.deepEqual(paths[0].steps[structuresIndex + 2].courses, ['fundamentos']);
  assert.equal(paths[0].steps[structuresIndex + 3].module, objects.id);
  assert.equal(paths[0].steps[structuresIndex + 4].module, problemSolving.id);
  assert.deepEqual(paths[0].steps[structuresIndex + 4].courses, ['fundamentos']);
  const objectPaths = paths.filter(path => path.steps.some(step => step.module === objects.id && step.courses.includes('fundamentos')));
  assert.equal(objectPaths.length, 3);
  for (const path of paths) {
    for (const id of path.prerequisites) assert.ok(byId.has(id), id);
    for (const step of path.steps) for (const id of step.courses) {
      assert.ok(byId.has(id), id);
      if (step.module) assert.ok(byId.get(id).modules.some(module => module.id === step.module));
    }
  }
  const comparison = await json(new URL('comparison.json', base));
  for (const concept of comparison) {
    assert.ok(concept.examples.length >= 2);
    for (const example of concept.examples) assert.ok(byId.has(example.course) && example.code && example.note);
  }
  for (const [hash, page] of [['#/glosario/variable', 'glossary'], ['#/comparador', 'comparison'],
    ['#/rutas', 'paths'], ['#/curso/fundamentos/modulo/logica', 'course']]) {
    globalThis.location = { hash };
    assert.equal(currentRoute().page, page);
  }
});

test('los proyectos tienen etapas únicas, recomendaciones válidas y progreso persistente', async () => {
  const projects = await json(new URL('projects.json', base));
  const catalog = await json(new URL('catalog.json', base));
  const courses = await Promise.all(catalog.map(path => json(new URL(path, base))));
  const paths = await json(new URL('paths.json', base));
  assert.deepEqual(projects.map(project => project.id), ['calculadora-gastos', 'inventario-salidas']);
  for (const project of projects) {
    assert.ok(project.tests.length && project.deliverables.length && project.acceptance.length);
    const stages = new Set(project.stages.map(stage => stage.id));
    assert.equal(stages.size, project.stages.length);
    assert.ok(project.stages.every(stage => stage.tasks.length > 0));
    assert.ok(paths[0].steps.some(step => step.project === project.id));
    for (const item of project.prerequisites) {
      const course = courses.find(course => course.id === item.course);
      assert.ok(course?.modules.some(module => module.lessons.some(lesson => lesson.id === item.lesson)));
    }
  }
  globalThis.location = { hash: '#/proyectos/inventario-salidas' };
  assert.deepEqual(currentRoute(), { page: 'projects', projectId: 'inventario-salidas' });
  let saved = JSON.stringify({ completed: ['una-leccion'], theme: 'light' });
  const storage = () => ({ getItem: () => saved, setItem: (_, value) => { saved = value; } });
  const warn = message => assert.fail(message);
  const store = createStore(storage, warn);
  assert.deepEqual(store.state.projectStages, []);
  assert.equal(store.toggle('projectStages', 'inventario-salidas/modelo'), true);
  const resumed = createStore(storage, warn);
  assert.deepEqual(resumed.state.completed, ['una-leccion']);
  assert.deepEqual(resumed.state.projectStages, ['inventario-salidas/modelo']);
  assert.equal(resumed.toggle('projectStages', 'inventario-salidas/modelo'), false);
});


test('las prácticas identifican respuestas y el progreso sincronizado se deduplica', async () => {
  const { checkAnswers } = await import('../frontend/js/practice.js');
  const { collectProgress, mergeProgress } = await import('../frontend/js/account.js');
  const practices = await json(new URL('practice.json', base));
  const cases = practices['fundamentos-logica-bucles'].cases;
  assert.deepEqual(checkAnswers(cases, [' 15 ', '0']), [true, true]);
  assert.deepEqual(checkAnswers(cases, ['16', '0']), [false, true]);
  for (const exercise of Object.values(practices)) assert.ok(exercise.cases.length > 0);
  const local = { completed: ['una'], exercises: [], favorites: [], projectStages: [] };
  const server = [{ kind: 'lesson', contentId: 'una' }, { kind: 'lesson', contentId: 'otra' }];
  assert.deepEqual(mergeProgress(local, server).completed, ['una', 'otra']);
  assert.deepEqual(collectProgress(local), [{ kind: 'lesson', contentId: 'una' }]);
});

test('el nivel principiante de JavaScript enlaza la evaluación y el proyecto', async () => {
  const course = await json(new URL('languages/javascript/course.json', base));
  const beginner = course.modules.find(module => module.level === 'beginner');
  assert.equal(beginner.lessons.length, 7);
  assert.deepEqual(beginner.topics, []);
  assert.equal(beginner.lessons[0].id, 'javascript-consola');
  const assessment = await json(new URL(beginner.assessment.file, base));
  assert.equal(assessment.cases.length, 6);
  assert.ok(assessment.cases.every(item => item.input && item.expected));
  const projects = await json(new URL('projects.json', base));
  assert.ok(projects.some(project => project.id === beginner.assessment.project));
  globalThis.location = { hash: '#/evaluacion/' + beginner.assessment.id };
  assert.deepEqual(currentRoute(), { page: 'assessment', assessmentId: beginner.assessment.id });
});
