namespace TaskManager.Api.Dtos.Auth;

public sealed record AuthResponse(string Token = null!, string Name = null!, string Email = null!);
