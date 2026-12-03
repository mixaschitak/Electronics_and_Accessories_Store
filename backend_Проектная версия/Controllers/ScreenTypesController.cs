using Microsoft.AspNetCore.Mvc;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Services;

namespace Electronics_and_Accessories_Store.Controllers;

[ApiController]
[Route("api/[controller]")]
[Tags("3. Справочники")]
public class ScreenTypesController : ApiControllerBase
{
    private readonly ScreenTypeService _screenTypes;

    public ScreenTypesController(ScreenTypeService screenTypes)
    {
        _screenTypes = screenTypes;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _screenTypes.GetAll();
        return ToResponse(result);
    }
}