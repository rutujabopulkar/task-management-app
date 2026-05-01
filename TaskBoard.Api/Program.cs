using Microsoft.EntityFrameworkCore;
using TaskBoard.Api.Data;
using TaskBoard.Api.Services;
using TaskBoard.Api.Helpers;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

// -------------------- SERVICES --------------------

// Controllers
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
    });

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));


// Services
builder.Services.AddScoped<ITaskService, TaskService>();
builder.Services.AddScoped<IDashboardService, DashboardService>();
builder.Services.AddScoped<ICommentService, CommentService>();

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();


// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        policy => policy
            .AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader());
});

var app = builder.Build();

// -------------------- MIDDLEWARE --------------------

// CORS
app.UseCors("AllowAll");

// Global error handler
app.UseMiddleware<ErrorHandlerMiddleware>();

// Swagger
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// -------------------- IMPORTANT FIX (SEED DATA) --------------------
//THIS FIXES "Invalid ProjectId"
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

    db.Database.EnsureCreated(); // optional safety

    if (!db.Projects.Any())
    {
        db.Projects.AddRange(
            new TaskBoard.Api.Models.Project
            {
                Name = "Demo Project",
                Description = "Seed Project 1"
            },
            new TaskBoard.Api.Models.Project
            {
                Name = "Main Project",
                Description = "Seed Project 2"
            }
        );

        db.SaveChanges();
    }
}

// -------------------- ROUTING --------------------
app.MapControllers();

app.Run();