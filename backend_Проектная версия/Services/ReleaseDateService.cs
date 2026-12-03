using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Data;

namespace Electronics_and_Accessories_Store.Services;

public class ReleaseDateService
{
    private readonly AppDbContext _db;

    public ReleaseDateService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Result> GetAll()
    {
        var releaseDates = await _db.ReleaseDates
            .OrderBy(r => r.Name)
            .ToListAsync();

        return Result.Ok(releaseDates);
    }
}
