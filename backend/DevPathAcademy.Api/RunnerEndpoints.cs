using System.Net.Http.Headers;

namespace DevPathAcademy.Api;

public sealed record RunRequest(string? Language, string? Source);

public static class RunnerEndpoints
{
    public static void MapRunner(this RouteGroupBuilder api, string token)
    {
        api.MapPost("/runs", async (RunRequest input, IHttpClientFactory factory, CancellationToken ct) =>
        {
            if (input.Language != "javascript" || string.IsNullOrWhiteSpace(input.Source) ||
                System.Text.Encoding.UTF8.GetByteCount(input.Source) > 16_384)
                return Results.BadRequest();
            using var client = factory.CreateClient("runner");
            using var message = new HttpRequestMessage(HttpMethod.Post, "/internal/runs")
            {
                Content = JsonContent.Create(input)
            };
            message.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);
            try
            {
                using var reply = await client.SendAsync(message, ct);
                var result = await reply.Content.ReadAsStringAsync(ct);
                return Results.Content(result, "application/json", statusCode: reply.StatusCode == System.Net.HttpStatusCode.Unauthorized
                    ? 503 : (int)reply.StatusCode);
            }
            catch (HttpRequestException) { return Results.StatusCode(503); }
            catch (OperationCanceledException) when (!ct.IsCancellationRequested) { return Results.StatusCode(503); }
        }).RequireAuthorization().RequireRateLimiting("runs");
    }
}
