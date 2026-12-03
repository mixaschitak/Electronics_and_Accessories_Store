using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Data;

namespace Electronics_and_Accessories_Store.Services;

public class ColorService
{
    private readonly AppDbContext _db;

    public ColorService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Result> GetAll(string? search)
    {
        var colors = await _db.Colors
            .OrderBy(c => c.Name)
            .ToListAsync();

        return Result.Ok(colors);
    }
}
