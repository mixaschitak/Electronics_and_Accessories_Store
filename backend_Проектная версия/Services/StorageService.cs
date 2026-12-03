using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Data;

namespace Electronics_and_Accessories_Store.Services;

public class StorageService
{
    private readonly AppDbContext _db;

    public StorageService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Result> GetAll()
    {
        var storages = await _db.Storages
            .OrderBy(s => s.Name)
            .ToListAsync();

        return Result.Ok(storages);
    }
}
