using System.ComponentModel.DataAnnotations;

namespace TaskBoard.Api.Models
{
    public class Project
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        public string? Description { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        //OK for DB relation
        public List<TaskItem> Tasks { get; set; } = new();
    }
}