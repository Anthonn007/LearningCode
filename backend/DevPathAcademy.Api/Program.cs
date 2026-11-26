using DevPathAcademy.Api;
using Microsoft.Extensions.FileProviders;
using Microsoft.AspNetCore.StaticFiles;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddProblemDetails();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddSingleton(provider => new CatalogStore(
    Path.Combine(AppContext.BaseDirectory, "wwwroot", "content")));
var connection = builder.Configuration.GetConnectionString("Learning");
var accountsEnabled = !string.IsNullOrWhiteSpace(connection);
if (accountsEnabled) builder.AddAccounts(connection!);
var runnerToken = builder.Configuration["Runner:Token"];
var runnerEnabled = accountsEnabled && builder.Environment.IsDevelopment() && runnerToken is { Length: >= 32 };
if (runnerEnabled)
    builder.Services.AddHttpClient("runner", client =>
    {
        client.BaseAddress = new Uri("http://127.0.0.1:4174");
        client.Timeout = TimeSpan.FromSeconds(65);
    });
var app = builder.Build();
app.UseExceptionHandler();
app.Use(async (context, next) =>
{
    context.Response.Headers["X-Content-Type-Options"] = "nosniff";
    context.Response.Headers["Referrer-Policy"] = "same-origin";
    context.Response.Headers["Content-Security-Policy"] = "default-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'";
    if (context.Request.Path.StartsWithSegments("/api/auth") || context.Request.Path.StartsWithSegments("/api/progress"))
        context.Response.Headers.CacheControl = "no-store";
    await next(context);
});

var staticFiles = new PhysicalFileProvider(Path.Combine(AppContext.BaseDirectory, "wwwroot"));
app.UseDefaultFiles(new DefaultFilesOptions { FileProvider = staticFiles });
var contentTypes = new FileExtensionContentTypeProvider();
contentTypes.Mappings[".md"] = "text/plain; charset=utf-8";
app.UseStaticFiles(new StaticFileOptions { FileProvider = staticFiles, ContentTypeProvider = contentTypes });
if (accountsEnabled)
{
    app.UseAuthentication();
    app.UseAuthorization();
    app.UseRateLimiter();
}

if (app.Environment.IsDevelopment()) app.UseSwagger();
var api = app.MapGroup("/api");
api.MapGet("/health", () => Results.Ok(new { status = "ok", accountsEnabled, runnerEnabled }));
if (accountsEnabled) api.MapAccounts();
if (runnerEnabled) api.MapRunner(runnerToken!);
api.MapGet("/courses", (CatalogStore store, CancellationToken ct) => store.GetCoursesAsync(ct));
api.MapGet("/courses/{id}", async (string id, CatalogStore store, CancellationToken ct) =>
    await store.GetCourseAsync(id, ct) is { } course ? Results.Ok(course) : Results.NotFound());
api.MapGet("/courses/{id}/modules", async (string id, CatalogStore store, CancellationToken ct) =>
    await store.GetCourseAsync(id, ct) is { } course ? Results.Ok(course.Modules) : Results.NotFound());
api.MapGet("/lessons/{id}", async (string id, CatalogStore store, CancellationToken ct) =>
    await store.GetLessonAsync(id, ct) is { } lesson ? Results.Ok(lesson) : Results.NotFound());
app.Run();
