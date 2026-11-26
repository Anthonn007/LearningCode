# Guía de contenido

Añade el manifiesto a `frontend/content/catalog.json`. Usa un `id` estable para el curso, cada módulo y cada lección. Cada curso declara `title`, `description`, `levels`, `prerequisites` y `modules`. Cada módulo declara `id`, `title`, `level`, `topics` y `lessons`. Los campos de lección se pueden consultar en `frontend/content/fundamentals/course.json`. `contentFile` se resuelve desde el manifiesto del curso. Asocia el ejercicio mediante `exercise.prompt`, `exercise.hint` y `exercise.solution`. Los módulos sin lecciones aparecen como planificados.

El Markdown admite encabezados de segundo y tercer nivel, párrafos, viñetas y bloques de código delimitados. Las explicaciones y los ejemplos se renderizan como texto. La incorporación de proyectos se definirá junto con su esquema en una fase posterior.

Los manifiestos pueden asociar una lección al glosario con `terms`, una lista de identificadores de `frontend/content/glossary.json`. Los recursos de comparación y rutas se encuentran en `frontend/content/comparison.json` y `frontend/content/paths.json`.

Para añadir un proyecto, incorpora una entrada en `frontend/content/projects.json` siguiendo el esquema de los proyectos publicados. Conserva los identificadores de proyecto y etapa para mantener el progreso existente. Las rutas pueden enlazar al proyecto mediante `project`, con `courses` vacío.
