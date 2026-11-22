using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Data;

namespace Electronics_and_Accessories_Store.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
     [Tags("3. Справочники")]
    public class ManufacturersController : ControllerBase
    {
        private readonly AppDbContext _db;
        public ManufacturersController(AppDbContext db) => _db = db;

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _db.Manufacturers.OrderBy(m => m.Name).ToListAsync());
        }
    }
}