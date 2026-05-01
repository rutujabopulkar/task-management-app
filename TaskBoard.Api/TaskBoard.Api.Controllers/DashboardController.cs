using Microsoft.AspNetCore.Mvc;
using TaskBoard.Api.Services;

namespace TaskBoard.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly IDashboardService _service;

        public DashboardController(IDashboardService service)
        {
            _service = service;
        }

        [HttpGet]
        public IActionResult GetDashboard()
        {
            var data = _service.GetDashboard();
            return Ok(data);
        }
    }
}