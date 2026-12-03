using Microsoft.AspNetCore.Mvc;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Services;

namespace Electronics_and_Accessories_Store.Controllers;

[ApiController]
[Route("api/[controller]")]
[Tags("3. Справочники")]
public class ProcessorsController : ApiControllerBase
{
    private readonly ProcessorService _processors;

    public ProcessorsController(ProcessorService processors)
    {
        _processors = processors;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _processors.GetAll();
        return ToResponse(result);
    }
}