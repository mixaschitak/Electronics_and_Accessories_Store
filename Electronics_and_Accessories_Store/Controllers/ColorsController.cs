using Microsoft.AspNetCore.Mvc;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Services;

namespace Electronics_and_Accessories_Store.Controllers;

[ApiController]
[Route("api/[controller]")]
[Tags("3. Справочники")]
public class ColorsController : ApiControllerBase
{
    private readonly ColorService _colors;

    public ColorsController(ColorService colors)
    {
        _colors = colors;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(string? search)
    {
        var result = await _colors.GetAll(search);
        return ToResponse(result);
    }
}