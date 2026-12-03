using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Data;

namespace Electronics_and_Accessories_Store.Services;

public class MaterialService
{
    private readonly AppDbContext _db;

    public MaterialService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Result> GetAll()
    {
        var materials = await _db.Materials
            .OrderBy(m => m.Name)
            .ToListAsync();

        return Result.Ok(materials);
    }
}
