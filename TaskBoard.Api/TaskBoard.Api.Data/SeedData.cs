using TaskBoard.Api.Models;

namespace TaskBoard.Api.Data
{
    public static class SeedData
    {
        public static void Initialize(AppDbContext context)
        {
            if (context.Projects.Any()) return;

            var project1 = new Project
            {
                Name = "Demo Project",
                Description = "First seeded project"
            };

            var project2 = new Project
            {
                Name = "Task Board App",
                Description = "Main project"
            };

            context.Projects.AddRange(project1, project2);
            context.SaveChanges();
        }
    }
}