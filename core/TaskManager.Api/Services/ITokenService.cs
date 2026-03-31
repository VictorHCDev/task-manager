using TaskManager.Api.Entities;

namespace TaskManager.Api.Services;

public interface ITokenService
{
    string GenerateToken(User user);
}
