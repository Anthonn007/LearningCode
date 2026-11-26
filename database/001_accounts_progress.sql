SET XACT_ABORT ON;
BEGIN TRANSACTION;

CREATE TABLE dbo.LearningAccounts (
    Id uniqueidentifier NOT NULL CONSTRAINT PK_LearningAccounts PRIMARY KEY,
    NormalizedEmail nvarchar(256) NOT NULL CONSTRAINT UQ_LearningAccounts_Email UNIQUE,
    Email nvarchar(256) NOT NULL,
    PasswordHash nvarchar(512) NOT NULL,
    CreatedAt datetimeoffset NOT NULL CONSTRAINT DF_LearningAccounts_CreatedAt DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.LearningProgress (
    AccountId uniqueidentifier NOT NULL,
    Kind varchar(24) NOT NULL,
    ContentId nvarchar(160) NOT NULL,
    CompletedAt datetimeoffset NOT NULL CONSTRAINT DF_LearningProgress_CompletedAt DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_LearningProgress PRIMARY KEY (AccountId, Kind, ContentId),
    CONSTRAINT FK_LearningProgress_Account FOREIGN KEY (AccountId) REFERENCES dbo.LearningAccounts(Id) ON DELETE CASCADE,
    CONSTRAINT CK_LearningProgress_Kind CHECK (Kind IN ('lesson', 'exercise', 'favorite', 'project-stage'))
);

COMMIT TRANSACTION;
