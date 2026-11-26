# API DevPath Academy

La API ASP.NET Core sirve la aplicación y los recursos del mismo origen. En Development expone el documento OpenAPI en `/swagger/v1/swagger.json`. Los descriptores educativos provienen del catálogo versionado.

| Método y ruta | Acceso | Resultado |
| --- | --- | --- |
| GET /api/health | Público | Estado y capacidades habilitadas |
| GET /api/courses | Público | Cursos y módulos |
| GET /api/courses/{id} | Público | Curso o 404 |
| GET /api/courses/{id}/modules | Público | Módulos del curso o 404 |
| GET /api/lessons/{id} | Público | Metadatos y Markdown o 404 |
| GET /api/auth/session | Cuentas habilitadas | Identidad de la sesión o valores nulos |
| POST /api/auth/register | Cuentas habilitadas | Registro y cookie de sesión |
| POST /api/auth/login | Cuentas habilitadas | Cookie de sesión o 401 |
| POST /api/auth/logout | Sesión | Cierre de sesión con encabezado X-DevPath-Request igual a 1 |
| GET /api/progress | Sesión | Registros de progreso de la cuenta |
| POST /api/progress | Sesión | Combina hasta 200 registros y devuelve el estado guardado |
| POST /api/runs | Sesión, laboratorio habilitado | Salida y estado de la ejecución JavaScript |

Progreso acepta objetos con `kind` y `contentId`. Los tipos son `lesson`, `exercise`, `favorite` y `project-stage`. La combinación agrega registros de forma idempotente. La reversión de progreso remoto queda pendiente. El registro y el inicio de sesión tienen límite de solicitudes por IP. El laboratorio limita las ejecuciones por cuenta.
