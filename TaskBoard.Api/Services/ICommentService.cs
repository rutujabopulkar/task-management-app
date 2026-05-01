using TaskBoard.Api.Dtos;

namespace TaskBoard.Api.Services
{
    public interface ICommentService
{
    object GetByTask(int taskId);
    object Create(int taskId, string text);  //  FIXED
    bool Delete(int id);
}
}