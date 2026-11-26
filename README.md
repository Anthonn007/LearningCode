# DevPath Academy

Academia de programación en español. La primera entrega incluye fundamentos, ocho planes de estudio y progreso local.

## Ejecutar

Desde la raíz, con Python 3:

```powershell
python -m http.server 8000 --bind 127.0.0.1 --directory frontend
```

Abre http://127.0.0.1:8000/. Usa el servidor HTTP para que los módulos ES y Fetch puedan cargar los archivos. No hay instalación de paquetes.

## Estructura

- `frontend/index.html` contiene la estructura de navegación.
- `frontend/css` contiene los estilos y temas.
- `frontend/js` contiene rutas, interfaz, carga de contenido y almacenamiento.
- `frontend/content` contiene catálogo, planes y lecciones.
- `docs` describe la arquitectura, las pruebas y el plan de trabajo.

Para publicar un curso o una lección, sigue [la guía de contenido](docs/CONTENT_GUIDE.md). Consulta [el plan](docs/ROADMAP.md) para conocer el orden de las fases pendientes.

## Recursos de aprendizaje

Fundamentos tiene lecciones publicadas en sus siete módulos, desde introducción hasta pensamiento lógico y resolución de problemas. Las lecciones con términos asociados enlazan al glosario. El comparador muestra ejemplos de variables, condicionales y funciones para las tecnologías que correspondan. Las rutas enlazan a los temas publicados e identifican los pasos planificados.

## Proyectos guiados

Abre **Proyectos** para elegir entre la calculadora de gastos y el control de salidas de inventario. Cada guía incluye requisitos, casos de prueba y etapas cuyo progreso se guarda en este navegador.

## Ejecutar con ASP.NET Core

Con el SDK de .NET 8 y Node.js 22 para las pruebas:

```powershell
dotnet run --project backend/DevPathAcademy.Api --urls http://127.0.0.1:5080
node --test tests/frontend.test.mjs code-runner/src/runner.test.js
```

Desde el servidor puedes abrir las lecciones y proyectos, usar prácticas con retroalimentación, explorar trazas y guardar borradores. El panel «Mi aprendizaje» enlaza a la evaluación de Fundamentos. **Formación profesional** incluye actividades de ingeniería, preguntas de entrevista y un tablero local de tickets.

### Cuentas y sincronización

Prepara SQL Server con el [esquema inicial](docs/DATABASE.md), configura `ConnectionStrings__Learning` y abre **Mi cuenta** desde la versión servida por ASP.NET Core. En desarrollo local por HTTP configura `ASPNETCORE_ENVIRONMENT=Development`. El botón de sincronización combina lecciones, ejercicios, favoritos y etapas del navegador y la cuenta. Los borradores y tickets se guardan en el navegador.

### Laboratorio de JavaScript en desarrollo

Con Docker activo, instala el servicio con `npm ci` desde `code-runner`. Define `DEVPATH_RUNNER_IMAGE` con el ID local de una imagen de Node.js 22 y `DEVPATH_RUNNER_TOKEN` con un token aleatorio de al menos 32 caracteres. Ejecuta `npm start` desde esa carpeta. Configura `Runner__Token` con el mismo valor en la API y ejecútala en Development con cuentas habilitadas. Inicia sesión y abre **Laboratorio**. El editor CodeMirror se distribuye como recurso local y tiene un campo de texto de respaldo. Revisa [seguridad](docs/SECURITY.md) y [pruebas](docs/TESTING.md).

Para preparar el paquete de la aplicación, ejecuta `dotnet publish backend/DevPathAcademy.Api -c Release`. El resultado incluye el frontend estático.
