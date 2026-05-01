using TaskBoard.Api.Data;
using TaskBoard.Api.Dtos;

namespace TaskBoard.Api.Services
{
    public class DashboardService : IDashboardService
    {
        private readonly AppDbContext _context;

        public DashboardService(AppDbContext context)
        {
            _context = context;
        }

        public DashboardDto GetDashboard()
        {
            var today = DateTime.UtcNow;

            var totalProjects = _context.Projects.Count();
            var totalTasks = _context.Tasks.Count();

            var overdueTasks = _context.Tasks
                .Count(t => t.DueDate < today && t.Status != "Done");

            var dueSoon = _context.Tasks
                .Count(t => t.DueDate >= today && t.DueDate <= today.AddDays(7));

            var tasksByStatus = _context.Tasks
                .GroupBy(t => t.Status)
                .ToDictionary(g => g.Key, g => g.Count());

            return new DashboardDto
            {
                TotalProjects = totalProjects,
                TotalTasks = totalTasks,
                OverdueTasks = overdueTasks,
                DueSoon = dueSoon,
                TasksByStatus = tasksByStatus
            };
        }
    }
}