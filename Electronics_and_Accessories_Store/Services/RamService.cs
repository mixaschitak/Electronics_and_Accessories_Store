using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Data;

namespace Electronics_and_Accessories_Store.Services;

public class RamService
{
    private readonly AppDbContext _db;

    public RamService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Result> GetAll()
    {
        var rams = await _db.Rams
            .OrderBy(r => r.Name)
            .ToListAsync();

        return Result.Ok(rams);
    }
}
