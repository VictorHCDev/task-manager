using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskManager.Api.Data;
using TaskManager.Api.Dtos.Tasks;
using TaskManager.Api.Entities;

namespace TaskManager.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class TasksController(AppDbContext context) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<TaskResponse>>> GetAll()
    {
        var userId = GetUserId();

        var tasks = await context.TaskItems
            .AsNoTracking()
            .Where(x => x.UserId == userId)
            .OrderByDescending(x => x.CreatedAt)
            .Select(x => new TaskResponse(
                x.Id,
                x.Title,
                x.Description,
                x.IsCompleted,
                x.CreatedAt
            )).ToListAsync();

        return Ok(tasks);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<TaskResponse>> GetById(Guid id)
    {
        var userId = GetUserId();

        var task = await context.TaskItems
            .AsNoTracking()
            .Where(x => x.Id == id && x.UserId == userId)
            .Select(x => new TaskResponse(
                x.Id,
                x.Title,
                x.Description,
                x.IsCompleted,
                x.CreatedAt
            )).FirstOrDefaultAsync();

        if (task is null)
            return NotFound(new { message = "Tarefa não encontrada" });

        return Ok(task);
    }

    [HttpPost]
    public async Task<ActionResult<TaskResponse>> Create([FromBody] CreateTask request)
    {
        var userId = GetUserId();

        var task = new TaskItem
        {
            Id = Guid.NewGuid(),
            Title = request.Title.Trim(),
            Description = string.IsNullOrWhiteSpace(request.Description) ? null : request.Description.Trim(),
            IsCompleted = false,
            CreatedAt = DateTimeOffset.UtcNow,
            UserId = userId
        };

        context.TaskItems.Add(task);
        await context.SaveChangesAsync();

        var response = new TaskResponse
        (
            task.Id,
            task.Title,
            task.Description,
            task.IsCompleted,
            task.CreatedAt
        );

        return CreatedAtAction(nameof(GetById), new { id = task.Id }, response);
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(Guid id, [FromBody] UpdateTask request)
    {
        var userId = GetUserId();

        var task = await context.TaskItems.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
        if (task is null)
            return NotFound(new { message = "Tarefa não encontrada." });

        task.Title = request.Title.Trim();
        task.Description = string.IsNullOrWhiteSpace(request.Description) ? null : request.Description.Trim();
        task.IsCompleted = request.IsCompleted;

        await context.SaveChangesAsync();

        return NoContent();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var userId = GetUserId();

        var task = await context.TaskItems.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
        if (task is null)
            return NotFound(new { message = "Tarefa não encontrada." });

        context.TaskItems.Remove(task);
        await context.SaveChangesAsync();

        return NoContent();
    }

    [Authorize]
    [HttpGet("debug-user")]
    public IActionResult DebugUser()
    {
        return Ok(User.Claims.Select(c => new { c.Type, c.Value }));
    }

    private Guid GetUserId()
    {
        var userIdClaim =
            User.FindFirst("sub")?.Value ??
            User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        if (!Guid.TryParse(userIdClaim, out var userId))
            throw new Exception("User ID inválido ou não encontrado no token");

        return userId;
    }
}
