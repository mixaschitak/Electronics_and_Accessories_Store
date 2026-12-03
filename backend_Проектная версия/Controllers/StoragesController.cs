using Microsoft.AspNetCore.Mvc;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Services;

namespace Electronics_and_Accessories_Store.Controllers;

[ApiController]
[Route("api/[controller]")]
[Tags("3. Справочники")]
public class StoragesController : ApiControllerBase
{
    private readonly StorageService _storages;

    public StoragesController(StorageService storages)
    {
        _storages = storages;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _storages.GetAll();
        return ToResponse(result);
    }
}