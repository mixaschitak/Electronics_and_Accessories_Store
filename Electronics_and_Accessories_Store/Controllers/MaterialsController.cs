using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Data;

namespace Electronics_and_Accessories_Store.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Tags("3. Справочники")]
    public class MaterialsController : ControllerBase
    {
        private readonly AppDbContext _db;
        public MaterialsController(AppDbContext db) => _db = db;

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _db.Materials.OrderBy(m => m.Name).ToListAsync());
        }
    }
}