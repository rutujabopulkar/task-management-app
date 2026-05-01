using TaskBoard.Api.Dtos;

namespace TaskBoard.Api.Services
{
    public interface ITaskService
    {
        //  Get all tasks (optional/global)
        List<TaskDto> GetAll();

        // Get single task
        TaskDto? GetById(int id);

        //  Get tasks by project (MAIN API USED BY FRONTEND)
        object GetByProject(
            int projectId,
            string? status,
            string? priority,
            string? sortBy,
            string? sortDir,
            int page,
            int pageSize
        );

        // Create task (must include ProjectId)
        TaskDto Create(CreateTaskDto dto);

        // Update task
        TaskDto? Update(int id, UpdateTaskDto dto);

        // Delete task
        bool Delete(int id);
    }
}