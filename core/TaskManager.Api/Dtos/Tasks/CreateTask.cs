using System.ComponentModel.DataAnnotations;

namespace TaskManager.Api.Dtos.Tasks;

public sealed record CreateTask
{
    [StringLength(150, MinimumLength = 3)] public required string Title { get; init; } = string.Empty;
    [StringLength(500)] public string? Description { get; init; }
};
