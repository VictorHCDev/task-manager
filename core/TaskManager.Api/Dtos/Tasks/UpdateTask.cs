using System.ComponentModel.DataAnnotations;

namespace TaskManager.Api.Dtos.Tasks;

public record UpdateTask
{
    [StringLength(150, MinimumLength = 3)] public required string Title { get; init; } = string.Empty;
    [StringLength(500)] public string? Description { get; set; }
    public bool IsCompleted { get; set; }
}
