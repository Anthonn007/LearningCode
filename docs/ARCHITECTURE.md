# Arquitectura

El frontend estático usa módulos ES, navegación por fragmentos, JSON y Markdown. Puede servirse por HTTP estático o desde ASP.NET Core. Conserva progreso, tema, borradores y tickets en el navegador.

La API .NET distribuye el mismo frontend y expone el catálogo. Con SQL Server configurado, agrega autenticación con cookies y persistencia de progreso por cuenta. La sincronización se inicia desde «Mi cuenta».

En desarrollo, la API puede delegar la ejecución JavaScript a un servicio Express que escucha en la interfaz de loopback. Express valida y limita las solicitudes y gestiona contenedores efímeros de Docker. El navegador se comunica con ASP.NET Core y nunca recibe el token interno.
