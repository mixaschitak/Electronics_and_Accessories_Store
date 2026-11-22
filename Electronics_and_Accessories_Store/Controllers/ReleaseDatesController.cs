using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Data;

namespace Electronics_and_Accessories_Store.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Tags("3. Справочники")]
    public class ReleaseDatesController : ControllerBase
    {
        private readonly AppDbContext _db;
        public ReleaseDatesController(AppDbContext db) => _db = db;

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _db.ReleaseDates.OrderBy(r => r.Name).ToListAsync());
        }
    }
}