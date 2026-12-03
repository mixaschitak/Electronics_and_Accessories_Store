using Microsoft.AspNetCore.Mvc;

namespace Electronics_and_Accessories_Store.Common;

public abstract class ApiControllerBase : ControllerBase
{
    protected IActionResult ToResponse(Result result)
    {
        if (!result.Success)
            return StatusCode(result.StatusCode,
                new { message = result.Message });

        if (result.StatusCode == 204)
            return NoContent();

        return StatusCode(result.StatusCode, result.Data);
    }
}
