export function currentRoute() {
  const parts = location.hash.slice(1).split('/').filter(Boolean);
  if (parts.length === 0) return { page: 'home' };
  if (parts.length === 1 && parts[0] === 'dashboard') return { page: 'dashboard' };
  if (parts.length === 1 && parts[0] === 'cursos') return { page: 'catalog' };
  if (parts[0] === 'glosario' && parts.length <= 2) return { page: 'glossary', term: parts[1] };
  if (parts[0] === 'comparador' && parts.length === 1) return { page: 'comparison' };
  if (parts[0] === 'profesional' && parts.length === 1) return { page: 'professional' };
  if (parts[0] === 'cuenta' && parts.length === 1) return { page: 'account' };
  if (parts[0] === 'laboratorio' && parts.length === 1) return { page: 'lab' };
  if (parts[0] === 'evaluacion' && parts.length <= 2) return { page: 'assessment', assessmentId: parts[1] };
  if (parts[0] === 'rutas' && parts.length === 1) return { page: 'paths' };
  if (parts[0] === 'proyectos' && parts.length <= 2) return { page: 'projects', projectId: parts[1] };
  if (parts[0] === 'curso' && parts[2] === 'modulo' && parts.length === 4) {
    return { page: 'course', courseId: parts[1], moduleId: parts[3] };
  }
  if (parts[0] === 'curso' && parts.length === 2) return { page: 'course', courseId: parts[1] };
  if (parts[0] === 'curso' && parts.length === 3) return { page: 'lesson', courseId: parts[1], lessonId: parts[2] };
  return { page: 'missing' };
}

export const courseUrl = course => '#/curso/' + course.id;
export const lessonUrl = (course, lesson) => courseUrl(course) + '/' + lesson.id;

export const projectUrl = id => '#/proyectos/' + id;

export const assessmentUrl = id => '#/evaluacion/' + id;
