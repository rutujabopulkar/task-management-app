using Microsoft.EntityFrameworkCore;
using TaskBoard.Api.Models;

namespace TaskBoard.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<TaskItem> Tasks { get; set; }

        //REQUIRED (fix CommentService error)
        public DbSet<Comment> Comments { get; set; }
        public DbSet<Project> Projects { get; set; }
    }
}