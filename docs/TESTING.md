# Pruebas

Desde la raíz, ejecuta `node --test tests/frontend.test.mjs code-runner/src/runner.test.js`. Para compilar la API, ejecuta `dotnet build backend/DevPathAcademy.Api`.

Con la API en ejecución, define `DEVPATH_TEST_URL` con su dirección y ejecuta `node --test tests/api.test.mjs`. Define `DEVPATH_TEST_ACCOUNTS=1` únicamente en una base de pruebas dedicada. El caso de integración crea dos cuentas de prueba, comprueba la separación del progreso y, si el laboratorio está habilitado, ejecuta un programa de JavaScript.

En el navegador, verifica el catálogo, una lección con práctica y traza, los borradores, los proyectos, el tablero, el laboratorio y la vista de cuenta en los modos de arranque que vayas a distribuir.

Para reproducir la integración completa, instala Express en `code-runner` con `npm ci`, compila la API en Debug y ejecuta `node tests/run-local-integration.cjs`. Requiere Docker en modo Linux y las imágenes `node:22-bookworm-slim` y `mcr.microsoft.com/mssql/server:2022-latest`. Usa los puertos locales 11433, 4174 y 18884. El script crea y elimina su propia base temporal.

La prueba `tests/browser.test.mjs` usa una instancia de Edge de prueba con depuración local y un perfil dedicado. Define `DEVPATH_EDGE_DEBUG_URL` y `DEVPATH_TEST_URL` para ejecutarla.
