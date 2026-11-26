using System.Text.Json;

namespace DevPathAcademy.Api;

public sealed record Course(string Id, string Title, string Description, string[] Levels,
    string[] Prerequisites, Module[] Modules);
public sealed record Module(string Id, string Title, string Level, string[] Topics, Lesson[] Lessons);
public sealed record Lesson(string Id, string Title, string Level, int EstimatedMinutes, string ContentFile, string[]? Terms);
public sealed record PublishedLesson(string CourseId, Lesson Metadata, string Markdown);

public sealed class CatalogStore(string root)
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);

    public async Task<Course[]> GetCoursesAsync(CancellationToken ct)
    {
        var entries = await LoadEntriesAsync(ct);
        return entries.Select(entry => entry.Course).ToArray();
    }

    public async Task<Course?> GetCourseAsync(string id, CancellationToken ct)
    {
        var entries = await LoadEntriesAsync(ct);
        return entries.FirstOrDefault(entry => entry.Course.Id == id)?.Course;
    }

    public async Task<PublishedLesson?> GetLessonAsync(string id, CancellationToken ct)
    {
        foreach (var entry in await LoadEntriesAsync(ct))
        {
            var lesson = entry.Course.Modules.SelectMany(module => module.Lessons).FirstOrDefault(item => item.Id == id);
            if (lesson is null) continue;
            var markdown = await File.ReadAllTextAsync(ResolvePath(entry.Directory, lesson.ContentFile), ct);
            return new PublishedLesson(entry.Course.Id, lesson, markdown);
        }
        return null;
    }

    private async Task<CatalogEntry[]> LoadEntriesAsync(CancellationToken ct)
    {
        var paths = await ReadJsonAsync<string[]>(ResolvePath(root, "catalog.json"), ct);
        return await Task.WhenAll(paths.Select(async path =>
        {
            var file = ResolvePath(root, path);
            return new CatalogEntry(await ReadJsonAsync<Course>(file, ct), Path.GetDirectoryName(file)!);
        }));
    }

    private static string ResolvePath(string directory, string relative)
    {
        var fullPath = Path.GetFullPath(relative, directory);
        var relation = Path.GetRelativePath(directory, fullPath);
        if (Path.IsPathRooted(relation) || relation == ".." ||
            relation.StartsWith(".." + Path.DirectorySeparatorChar, StringComparison.Ordinal))
            throw new InvalidDataException("El manifiesto apunta fuera del directorio de contenido.");
        return fullPath;
    }

    private static async Task<T> ReadJsonAsync<T>(string file, CancellationToken ct)
    {
        await using var stream = File.OpenRead(file);
        return await JsonSerializer.DeserializeAsync<T>(stream, JsonOptions, ct)
            ?? throw new InvalidDataException("El manifiesto no contiene datos.");
    }

    private sealed record CatalogEntry(Course Course, string Directory);
}
