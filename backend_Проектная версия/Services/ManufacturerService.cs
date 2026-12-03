using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Data;

namespace Electronics_and_Accessories_Store.Services;

public class ManufacturerService
{
    private readonly AppDbContext _db;

    public ManufacturerService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Result> GetAll()
    {
        var manufacturers = await _db.Manufacturers
            .OrderBy(m => m.Name)
            .ToListAsync();

        return Result.Ok(manufacturers);
    }
}
