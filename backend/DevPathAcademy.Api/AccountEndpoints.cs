using System.Net.Mail;
using System.Security.Claims;
using System.Text.RegularExpressions;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.RateLimiting;

namespace DevPathAcademy.Api;

public static partial class AccountEndpoints
{
    public static void AddAccounts(this WebApplicationBuilder builder, string connection)
    {
        builder.Services.AddSingleton(new LearningAccounts(connection));
        builder.Services.AddSingleton<IPasswordHasher<Account>, PasswordHasher<Account>>();
        builder.Services.AddAuthorization();
        builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme).AddCookie(options =>
        {
            options.Cookie.Name = "devpath-session";
            options.Cookie.HttpOnly = true;
            options.Cookie.SecurePolicy = builder.Environment.IsDevelopment() ? CookieSecurePolicy.SameAsRequest : CookieSecurePolicy.Always;
            options.Cookie.SameSite = SameSiteMode.Strict;
            options.Events.OnRedirectToLogin = context => { context.Response.StatusCode = 401; return Task.CompletedTask; };
            options.Events.OnRedirectToAccessDenied = context => { context.Response.StatusCode = 403; return Task.CompletedTask; };
        });
        builder.Services.AddRateLimiter(options =>
        {
            options.RejectionStatusCode = 429;
            options.AddPolicy("accounts", context => RateLimitPartition.GetFixedWindowLimiter(
                context.Connection.RemoteIpAddress?.ToString() ?? "local",
                _ => new FixedWindowRateLimiterOptions { PermitLimit = 10, Window = TimeSpan.FromMinutes(1) }));
            options.AddPolicy("runs", context => RateLimitPartition.GetFixedWindowLimiter(
                context.User.FindFirstValue(ClaimTypes.NameIdentifier) ?? context.Connection.RemoteIpAddress?.ToString() ?? "local",
                _ => new FixedWindowRateLimiterOptions { PermitLimit = 6, Window = TimeSpan.FromMinutes(1) }));
        });
    }

    public static void MapAccounts(this RouteGroupBuilder api)
    {
        api.MapGet("/auth/session", (ClaimsPrincipal user) => Results.Ok(new
        {
            email = user.FindFirstValue(ClaimTypes.Email),
            id = user.FindFirstValue(ClaimTypes.NameIdentifier)
        }));
        var auth = api.MapGroup("/auth").RequireRateLimiting("accounts");
        auth.MapPost("/register", async (Credentials input, HttpContext context, LearningAccounts storage,
            IPasswordHasher<Account> hasher, CancellationToken ct) =>
        {
            if (!ValidEmail(input.Email) || input.Password is not { Length: >= 12 and <= 128 }) return Results.BadRequest();
            var account = new Account(Guid.NewGuid(), input.Email!, "");
            account = account with { PasswordHash = hasher.HashPassword(account, input.Password) };
            if (!await storage.AddAsync(account, ct)) return Results.Conflict();
            await SignInAsync(context, account);
            return Results.Ok(new { account.Email, account.Id });
        });
        auth.MapPost("/login", async (Credentials input, HttpContext context, LearningAccounts storage,
            IPasswordHasher<Account> hasher, CancellationToken ct) =>
        {
            if (!ValidEmail(input.Email) || input.Password is not { Length: >= 1 and <= 128 }) return Results.BadRequest();
            var account = await storage.FindAsync(input.Email!, ct);
            if (account is null || hasher.VerifyHashedPassword(account, account.PasswordHash, input.Password) == PasswordVerificationResult.Failed)
                return Results.Unauthorized();
            await SignInAsync(context, account);
            return Results.Ok(new { account.Email, account.Id });
        });
        auth.MapPost("/logout", async (HttpContext context) =>
        {
            if (context.Request.Headers["X-DevPath-Request"] != "1") return Results.BadRequest();
            await context.SignOutAsync();
            return Results.NoContent();
        }).RequireAuthorization().DisableRateLimiting();
        api.MapGet("/progress", async (ClaimsPrincipal user, LearningAccounts storage, CancellationToken ct) =>
            Results.Ok(await storage.ReadProgressAsync(AccountId(user), ct))).RequireAuthorization();
        api.MapPost("/progress", async (ProgressItem[] items, ClaimsPrincipal user, LearningAccounts storage, CancellationToken ct) =>
        {
            if (items.Length > 200 || items.Any(item => item is null || item.Kind is not ("lesson" or "exercise" or "favorite" or "project-stage") ||
                item.ContentId is not { Length: >= 1 and <= 160 } || !ContentId().IsMatch(item.ContentId)))
                return Results.BadRequest();
            var account = AccountId(user);
            await storage.AddProgressAsync(account, items, ct);
            return Results.Ok(await storage.ReadProgressAsync(account, ct));
        }).RequireAuthorization();
    }

    private static bool ValidEmail(string? email) => email is { Length: >= 3 and <= 256 }
        && MailAddress.TryCreate(email, out var parsed) && parsed.Address == email;
    private static Guid AccountId(ClaimsPrincipal user) => Guid.Parse(user.FindFirstValue(ClaimTypes.NameIdentifier)!);

    private static Task SignInAsync(HttpContext context, Account account) => context.SignInAsync(new ClaimsPrincipal(
        new ClaimsIdentity([new Claim(ClaimTypes.NameIdentifier, account.Id.ToString()), new Claim(ClaimTypes.Email, account.Email)],
            CookieAuthenticationDefaults.AuthenticationScheme)));

    [GeneratedRegex(@"\A[a-z0-9]+(?:[-/][a-z0-9]+)*\z")]
    private static partial Regex ContentId();
    public sealed record Credentials(string? Email, string? Password);
}
