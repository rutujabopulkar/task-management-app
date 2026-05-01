namespace TaskBoard.Api.Dtos
{
    public class DashboardDto
    {
        public int TotalProjects { get; set; }
        public int TotalTasks { get; set; }
        public int OverdueTasks { get; set; }
        public int DueSoon { get; set; }

        public Dictionary<string, int> TasksByStatus { get; set; }
    }
}