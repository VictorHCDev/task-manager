using System.ComponentModel.DataAnnotations;

namespace TaskManager.Api.Dtos.Auth;

public record RegisterRequest
{
    [StringLength(120, MinimumLength = 2)] public required string Name { get; init; }
    [EmailAddress] public required string Email { get; init; }
    [MinLength(8)] public required string Password { get; init; }
}
