using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Data;

namespace Electronics_and_Accessories_Store.Services;

public class ProcessorService
{
    private readonly AppDbContext _db;

    public ProcessorService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Result> GetAll()
    {
        var processors = await _db.Processors
            .OrderBy(p => p.Name)
            .ToListAsync();

        return Result.Ok(processors);
    }
}
