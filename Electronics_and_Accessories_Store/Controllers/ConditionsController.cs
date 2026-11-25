using Microsoft.AspNetCore.Mvc;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Services;

namespace Electronics_and_Accessories_Store.Controllers;

[ApiController]
[Route("api/[controller]")]
[Tags("3. Справочники")]
public class ConditionsController : ApiControllerBase
{
    private readonly ConditionService _conditions;

    public ConditionsController(ConditionService conditions)
    {
        _conditions = conditions;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _conditions.GetAll();
        return ToResponse(result);
    }
}