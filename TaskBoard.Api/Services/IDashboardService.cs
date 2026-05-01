using TaskBoard.Api.Dtos;

namespace TaskBoard.Api.Services
{
    public interface IDashboardService
    {
        DashboardDto GetDashboard();
    }
}