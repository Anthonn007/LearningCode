using System.Data;
using Microsoft.Data.SqlClient;

namespace DevPathAcademy.Api;

public sealed record Account(Guid Id, string Email, string PasswordHash);
public sealed record ProgressItem(string Kind, string ContentId);

public sealed class LearningAccounts(string connectionString)
{
    public async Task<bool> AddAsync(Account account, CancellationToken ct)
    {
        await using var connection = await OpenAsync(ct);
        await using var command = connection.CreateCommand();
        command.CommandText = """
            INSERT dbo.LearningAccounts (Id, NormalizedEmail, Email, PasswordHash)
            VALUES (@id, @normalizedEmail, @email, @hash)
            """;
        command.Parameters.Add("@id", SqlDbType.UniqueIdentifier).Value = account.Id;
        command.Parameters.Add("@normalizedEmail", SqlDbType.NVarChar, 256).Value = account.Email.ToUpperInvariant();
        command.Parameters.Add("@email", SqlDbType.NVarChar, 256).Value = account.Email;
        command.Parameters.Add("@hash", SqlDbType.NVarChar, 512).Value = account.PasswordHash;
        try { return await command.ExecuteNonQueryAsync(ct) == 1; }
        catch (SqlException error) when (error.Number is 2601 or 2627) { return false; }
    }

    public async Task<Account?> FindAsync(string email, CancellationToken ct)
    {
        await using var connection = await OpenAsync(ct);
        await using var command = connection.CreateCommand();
        command.CommandText = "SELECT Id, Email, PasswordHash FROM dbo.LearningAccounts WHERE NormalizedEmail = @email";
        command.Parameters.Add("@email", SqlDbType.NVarChar, 256).Value = email.ToUpperInvariant();
        await using var reader = await command.ExecuteReaderAsync(ct);
        return await reader.ReadAsync(ct) ? new Account(reader.GetGuid(0), reader.GetString(1), reader.GetString(2)) : null;
    }

    public async Task<ProgressItem[]> ReadProgressAsync(Guid accountId, CancellationToken ct)
    {
        await using var connection = await OpenAsync(ct);
        await using var command = connection.CreateCommand();
        command.CommandText = "SELECT Kind, ContentId FROM dbo.LearningProgress WHERE AccountId = @account ORDER BY Kind, ContentId";
        command.Parameters.Add("@account", SqlDbType.UniqueIdentifier).Value = accountId;
        await using var reader = await command.ExecuteReaderAsync(ct);
        var items = new List<ProgressItem>();
        while (await reader.ReadAsync(ct)) items.Add(new ProgressItem(reader.GetString(0), reader.GetString(1)));
        return items.ToArray();
    }

    public async Task AddProgressAsync(Guid accountId, ProgressItem[] items, CancellationToken ct)
    {
        await using var connection = await OpenAsync(ct);
        await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(ct);
        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = """
            INSERT dbo.LearningProgress (AccountId, Kind, ContentId)
            SELECT @account, @kind, @content
            WHERE NOT EXISTS (
              SELECT 1 FROM dbo.LearningProgress WITH (UPDLOCK, HOLDLOCK)
              WHERE AccountId = @account AND Kind = @kind AND ContentId = @content
            )
            """;
        command.Parameters.Add("@account", SqlDbType.UniqueIdentifier).Value = accountId;
        var kind = command.Parameters.Add("@kind", SqlDbType.VarChar, 24);
        var content = command.Parameters.Add("@content", SqlDbType.NVarChar, 160);
        foreach (var item in items.Distinct().OrderBy(item => item.Kind, StringComparer.Ordinal).ThenBy(item => item.ContentId, StringComparer.Ordinal))
        {
            kind.Value = item.Kind;
            content.Value = item.ContentId;
            await command.ExecuteNonQueryAsync(ct);
        }
        await transaction.CommitAsync(ct);
    }

    private async Task<SqlConnection> OpenAsync(CancellationToken ct)
    {
        var connection = new SqlConnection(connectionString);
        try
        {
            await connection.OpenAsync(ct);
            return connection;
        }
        catch
        {
            await connection.DisposeAsync();
            throw;
        }
    }
}
