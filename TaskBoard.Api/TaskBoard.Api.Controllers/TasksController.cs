using Microsoft.AspNetCore.Mvc;
using TaskBoard.Api.Models;
using Microsoft.EntityFrameworkCore;
using TaskBoard.Api.Data;
using TaskBoard.Api.Dtos;

namespace TaskBoard.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TasksController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TasksController(AppDbContext context)
        {
            _context = context;
        }

        //GET ALL TASKS BY PROJECT
        [HttpGet]
        public IActionResult GetTasks([FromQuery] int projectId)
        {
            var tasks = _context.Tasks
                .Where(t => t.ProjectId == projectId)
                .ToList();

            return Ok(tasks);
        }

        //GET TASK BY ID (VERY IMPORTANT FOR UPDATE PAGE)
        [HttpGet("{id}")]
        public IActionResult GetTask(int id)
        {
            var task = _context.Tasks.FirstOrDefault(t => t.Id == id);

            if (task == null)
                return NotFound("Task not found");

            return Ok(task);
        }

        //CREATE TASK (FIXED)
        [HttpPost]
            public IActionResult CreateTask([FromBody] CreateTaskDto dto)
        {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var task = new TaskItem
        {
            ProjectId = dto.ProjectId,
            Title = dto.Title,
            Description = dto.Description,
            Status = dto.Status,
            Priority = dto.Priority,
            DueDate = dto.DueDate,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _context.Tasks.Add(task);
        _context.SaveChanges();

        return Ok(task);
    }

        // UPDATE TASK
        [HttpPut("{id}")]
        public IActionResult UpdateTask(int id, [FromBody] TaskDto dto)
        {
            var task = _context.Tasks.FirstOrDefault(t => t.Id == id);

            if (task == null)
                return NotFound("Task not found");

            task.Title = dto.Title;
            task.Description = dto.Description;
            task.Status = dto.Status;
            task.Priority = dto.Priority;
            task.DueDate = dto.DueDate;

            _context.SaveChanges();

            return Ok(task);
        }

        //DELETE TASK
        [HttpDelete("{id}")]
        public IActionResult DeleteTask(int id)
        {
            var task = _context.Tasks.FirstOrDefault(t => t.Id == id);

            if (task == null)
                return NotFound();

            _context.Tasks.Remove(task);
            _context.SaveChanges();

            return Ok();
        }
    }
}