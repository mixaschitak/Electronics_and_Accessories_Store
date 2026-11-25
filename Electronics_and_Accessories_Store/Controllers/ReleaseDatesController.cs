using Microsoft.AspNetCore.Mvc;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Services;

namespace Electronics_and_Accessories_Store.Controllers;

[ApiController]
[Route("api/[controller]")]
[Tags("3. Справочники")]
public class ReleaseDatesController : ApiControllerBase
{
    private readonly ReleaseDateService _releaseDates;

    public ReleaseDatesController(ReleaseDateService releaseDates)
    {
        _releaseDates = releaseDates;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _releaseDates.GetAll();
        return ToResponse(result);
    }
}