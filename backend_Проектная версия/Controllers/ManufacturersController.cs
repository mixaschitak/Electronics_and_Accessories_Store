using Microsoft.AspNetCore.Mvc;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Services;

namespace Electronics_and_Accessories_Store.Controllers;

[ApiController]
[Route("api/[controller]")]
[Tags("3. Справочники")]
public class ManufacturersController : ApiControllerBase
{
    private readonly ManufacturerService _manufacturers;

    public ManufacturersController(ManufacturerService manufacturers)
    {
        _manufacturers = manufacturers;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _manufacturers.GetAll();
        return ToResponse(result);
    }
}