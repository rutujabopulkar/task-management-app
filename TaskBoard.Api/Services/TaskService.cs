using System;
using System.Collections.Generic;
using System.Linq;
using TaskBoard.Api.Data;
using TaskBoard.Api.Models;
using TaskBoard.Api.Dtos;

namespace TaskBoard.Api.Services
{
    public class TaskService : ITaskService
    {
        private readonly AppDbContext _context;

        public TaskService(AppDbContext context)
        {
            _context = context;
        }

        // Get all tasks
        public List<TaskDto> GetAll()
        {
            return _context.Tasks
                .Select(t => new TaskDto
                {
                    Id = t.Id,
                    Title = t.Title,
                    Description = t.Description,
                    Status = t.Status,
                    Priority = t.Priority,
                    DueDate = t.DueDate
                })
                .ToList();
        }

        // Get task by ID
        public TaskDto? GetById(int id)
        {
            var task = _context.Tasks.Find(id);
            if (task == null) return null;

            return new TaskDto
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                Status = task.Status,
                Priority = task.Priority,
                DueDate = task.DueDate
            };
        }

        //  Get tasks by Project (MAIN API)
        public object GetByProject(
            int projectId,
            string? status,
            string? priority,
            string? sortBy,
            string? sortDir,
            int page,
            int pageSize)
        {
            var query = _context.Tasks
                .Where(t => t.ProjectId == projectId)
                .AsQueryable();

            // 🔍 Filters
            if (!string.IsNullOrEmpty(status))
                query = query.Where(t => t.Status == status);

            if (!string.IsNullOrEmpty(priority))
                query = query.Where(t => t.Priority == priority);

            // 🔽 Sorting
            if (sortBy == "createdAt")
            {
                query = sortDir == "desc"
                    ? query.OrderByDescending(t => t.CreatedAt)
                    : query.OrderBy(t => t.CreatedAt);
            }

            var total = query.Count();

            var tasks = query
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .Select(t => new TaskDto
                {
                    Id = t.Id,
                    Title = t.Title,
                    Description = t.Description,
                    Status = t.Status,
                    Priority = t.Priority,
                    DueDate = t.DueDate
                })
                .ToList();

            return new
            {
                data = tasks,
                page,
                totalPages = (int)Math.Ceiling(total / (double)pageSize)
            };
        }

        // Create Task
        public TaskDto Create(CreateTaskDto dto)
        {
            //Check project exists
            var projectExists = _context.Projects.Any(p => p.Id == dto.ProjectId);
            if (!projectExists)
                throw new Exception("Invalid ProjectId");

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

            return new TaskDto
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                Status = task.Status,
                Priority = task.Priority,
                DueDate = task.DueDate
            };
        }

        // Update Task
        public TaskDto? Update(int id, UpdateTaskDto dto)
        {
            var task = _context.Tasks.Find(id);
            if (task == null) return null;

            task.Title = dto.Title;
            task.Description = dto.Description;
            task.Status = dto.Status;
            task.Priority = dto.Priority;
            task.DueDate = dto.DueDate;
            task.UpdatedAt = DateTime.UtcNow;

            _context.SaveChanges();

            return new TaskDto
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                Status = task.Status,
                Priority = task.Priority,
                DueDate = task.DueDate
            };
        }

        //Delete Task
        public bool Delete(int id)
        {
            var task = _context.Tasks.Find(id);
            if (task == null) return false;

            _context.Tasks.Remove(task);
            _context.SaveChanges();

            return true;
        }
    }
}