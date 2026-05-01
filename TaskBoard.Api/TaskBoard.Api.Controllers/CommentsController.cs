using Microsoft.AspNetCore.Mvc;
using TaskBoard.Api.Data;
using TaskBoard.Api.Models;
using TaskBoard.Api.Dtos;

namespace TaskBoard.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CommentsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CommentsController(AppDbContext context)
        {
            _context = context;
        }

        // GET COMMENTS
        [HttpGet("{taskId}")]
        public IActionResult GetComments(int taskId)
        {
            var comments = _context.Comments
                .Where(c => c.TaskId == taskId)
                .ToList();

            return Ok(comments);
        }

        //CREATE COMMENT (FIXED 100%)
        [HttpPost("{taskId}")]
        public IActionResult CreateComment(int taskId, [FromBody] CreateCommentDto dto)
        {
            if (dto == null || string.IsNullOrEmpty(dto.Text))
                return BadRequest("Comment text required");

            var comment = new Comment
            {
                TaskId = taskId,
                Text = dto.Text,
                CreatedAt = DateTime.UtcNow
            };

            _context.Comments.Add(comment);
            _context.SaveChanges();

            return Ok(comment);
        }

        // DELETE COMMENT
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var comment = _context.Comments.Find(id);
            if (comment == null) return NotFound();

            _context.Comments.Remove(comment);
            _context.SaveChanges();

            return Ok();
        }
    }
}