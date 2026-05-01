using System.ComponentModel.DataAnnotations;

namespace TaskBoard.Api.Dtos
{
    public class CreateTaskDto
    {
        [Required]
        public int ProjectId { get; set; }

        [Required]
        public string Title { get; set; }

        public string? Description { get; set; }

        [Required]
        public string Status { get; set; } = "Todo";

        [Required]
        public string Priority { get; set; } = "Medium";

        public DateTime? DueDate { get; set; }
    }
}