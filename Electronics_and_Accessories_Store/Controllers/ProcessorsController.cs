using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Data;

namespace Electronics_and_Accessories_Store.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Tags("3. Справочники")]

    public class ProcessorsController : ControllerBase
    {
        private readonly AppDbContext _db;
        public ProcessorsController(AppDbContext db) => _db = db;

        [HttpGet]
        public async Task<IActionResult> GetAll() => Ok(await _db.Processors.OrderBy(p => p.Name).ToListAsync());
    }
}