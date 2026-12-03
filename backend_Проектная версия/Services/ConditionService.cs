using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Data;

namespace Electronics_and_Accessories_Store.Services;

public class ConditionService
{
    private readonly AppDbContext _db;

    public ConditionService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Result> GetAll()
    {
        var conditions = await _db.Conditions
            .OrderBy(c => c.Name)
            .ToListAsync();

        return Result.Ok(conditions);
    }
}
