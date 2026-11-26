# Seguridad

Los archivos educativos se renderizan con nodos de texto. ASP.NET Core aplica una política de contenido de mismo origen, desactiva el almacenamiento intermedio de respuestas de sesión y progreso y usa cookies HttpOnly y SameSite Strict. En producción requiere cookies Secure. El registro y el inicio de sesión están limitados por IP. SQL Server recibe consultas parametrizadas y almacena hashes generados con PasswordHasher de ASP.NET Core.

El laboratorio está disponible únicamente cuando se configura en desarrollo. Express escucha en 127.0.0.1 y requiere un token interno. Cada ejecución usa un contenedor nuevo, sin red, con sistema de archivos de solo lectura, usuario sin privilegios y límites de memoria, CPU, procesos, tiempo y salida. El servicio exige el identificador local de la imagen. El motor de Docker conserva los argumentos del programa durante la ejecución, accesibles para sus administradores. La cuenta que ejecuta Express necesita acceso a Docker. Mantén este laboratorio en una máquina de desarrollo y deja desactivada la ejecución remota en el despliegue.

Para una puesta en producción con cuentas, configura HTTPS, persistencia protegida de las claves de Data Protection y una cuenta de SQL Server con los permisos mínimos. Guarda las credenciales en el entorno o en el almacén de secretos del despliegue.
