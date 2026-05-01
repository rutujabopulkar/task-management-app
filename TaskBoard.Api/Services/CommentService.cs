using TaskBoard.Api.Data;
using TaskBoard.Api.Models;

namespace TaskBoard.Api.Services
{
    public class CommentService : ICommentService
    {
        private readonly AppDbContext _context;

        public CommentService(AppDbContext context)
        {
            _context = context;
        }

        // GET COMMENTS
        public object GetByTask(int taskId)
        {
            return _context.Comments
                .Where(c => c.TaskId == taskId)
                .Select(c => new
                {
                    c.Id,
                    c.Text,
                    c.CreatedAt
                })
                .ToList();
        }

        // CREATE COMMENT (FIXED)
        public object Create(int taskId, string text)
        {
            var comment = new Comment
            {
                TaskId = taskId,
                Text = text,
                CreatedAt = DateTime.UtcNow
            };

            _context.Comments.Add(comment);
            _context.SaveChanges();

            return comment;
        }

        // DELETE
        public bool Delete(int id)
        {
            var comment = _context.Comments.Find(id);
            if (comment == null) return false;

            _context.Comments.Remove(comment);
            _context.SaveChanges();
            return true;
        }
    }
}