using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Dtos;
using Electronics_and_Accessories_Store.Models;
using Electronics_and_Accessories_Store.Services;

namespace Electronics_and_Accessories_Store.Controllers;

[ApiController]
[Route("api/[controller]")]
[Tags("2. Товары (Телефоны)")]
public class PhonesController : ApiControllerBase
{
    private readonly PhoneService _phones;

    public PhonesController(PhoneService phones)
    {
        _phones = phones;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(string? search, int? colorId, int? storageId, int? manufacturerId)
    {
        var result = await _phones.GetAll(search, colorId, storageId, manufacturerId);
        return ToResponse(result);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var result = await _phones.GetById(id);
        return ToResponse(result);
    }

    [HttpPost]
    [Authorize(Roles = Roles.Admin)]
    public async Task<IActionResult> Create(SavePhoneDto dto)
    {
        var result = await _phones.Create(dto);
        return ToResponse(result);
    }

    [HttpPut("{id}")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<IActionResult> Update(int id, SavePhoneDto dto)
    {
        var result = await _phones.Update(id, dto);
        return ToResponse(result);
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<IActionResult> Delete(int id)
    {
        var result = await _phones.Delete(id);
        return ToResponse(result);
    }
}