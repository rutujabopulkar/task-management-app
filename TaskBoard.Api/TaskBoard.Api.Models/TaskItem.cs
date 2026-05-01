namespace TaskBoard.Api.Models
{
    public class TaskItem
    {
        public int Id { get; set; }
        public int ProjectId { get; set; }

        public string Title { get; set; }
        public string Description { get; set; }

        public string Status { get; set; }
        public string Priority { get; set; }

        public DateTime? DueDate { get; set; }

        //FIX MISSING FIELDS
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}