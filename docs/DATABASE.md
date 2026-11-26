# Base de datos

Crea una base vacía en SQL Server y aplica `database/001_accounts_progress.sql` una sola vez con un usuario de migración. Configura `ConnectionStrings__Learning` en el proceso de la API. Para servir la aplicación con cuentas, usa un usuario con permisos acotados de lectura e inserción sobre las tablas.

```mermaid
erDiagram
    LearningAccounts ||--o{ LearningProgress : registra
    LearningAccounts {
        uniqueidentifier Id PK
        nvarchar NormalizedEmail UK
        nvarchar Email
        nvarchar PasswordHash
        datetimeoffset CreatedAt
    }
    LearningProgress {
        uniqueidentifier AccountId PK, FK
        varchar Kind PK
        nvarchar ContentId PK
        datetimeoffset CompletedAt
    }
```

El identificador de contenido apunta a los recursos versionados. La clave compuesta evita duplicados y la transacción guarda lotes completos. La aplicación usa consultas parametrizadas con Microsoft.Data.SqlClient.
