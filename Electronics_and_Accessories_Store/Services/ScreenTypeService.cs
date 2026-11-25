using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Data;

namespace Electronics_and_Accessories_Store.Services;

public class ScreenTypeService
{
    private readonly AppDbContext _db;

    public ScreenTypeService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Result> GetAll()
    {
        var screenTypes = await _db.ScreenTypes
            .OrderBy(s => s.Name)
            .ToListAsync();

        return Result.Ok(screenTypes);
    }
}
