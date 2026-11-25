using Microsoft.AspNetCore.Mvc;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Services;

namespace Electronics_and_Accessories_Store.Controllers;

[ApiController]
[Route("api/[controller]")]
[Tags("3. Справочники")]
public class RamsController : ApiControllerBase
{
    private readonly RamService _rams;

    public RamsController(RamService rams)
    {
        _rams = rams;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _rams.GetAll();
        return ToResponse(result);
    }
}