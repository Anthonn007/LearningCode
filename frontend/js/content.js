const base = new URL('../content/', import.meta.url);

async function fetchFile(path, format) {
  const response = await fetch(new URL(path, base));
  if (!response.ok) throw new Error('Contenido no disponible');
  return response[format]();
}

export async function loadCourses() {
  const paths = await fetchFile('catalog.json', 'json');
  return Promise.all(paths.map(async path => {
    const course = await fetchFile(path, 'json');
    return { ...course, directory: path.slice(0, path.lastIndexOf('/') + 1) };
  }));
}

export function loadLesson(course, lesson) {
  return fetchFile(course.directory + lesson.contentFile, 'text');
}


export function loadResource(file) {
  return fetchFile(file, 'json');
}
