using Microsoft.AspNetCore.Mvc;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Services;

namespace Electronics_and_Accessories_Store.Controllers;

[ApiController]
[Route("api/[controller]")]
[Tags("3. Справочники")]
public class MaterialsController : ApiControllerBase
{
    private readonly MaterialService _materials;

    public MaterialsController(MaterialService materials)
    {
        _materials = materials;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _materials.GetAll();
        return ToResponse(result);
    }
}