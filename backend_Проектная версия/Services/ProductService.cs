using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Data;
using Electronics_and_Accessories_Store.Models;

namespace Electronics_and_Accessories_Store.Services;

public class ProductQuery
{
    public string? Search { get; set; }
    public int? CategoryId { get; set; }
    public int? ManufacturerId { get; set; }
    public int? MinPrice { get; set; }
    public int? MaxPrice { get; set; }
    public bool InStock { get; set; }
    public double? MinRating { get; set; }
    public string? Sort { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 12;
}

public record PagedResult<T>(IReadOnlyList<T> Items, int Total, int Page, int PageSize, int TotalPages);

public class ProductService
{
    private readonly AppDbContext _db;

    public ProductService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<PagedResult<Product>> GetAll(ProductQuery query)
    {
        var page = Math.Max(1, query.Page);
        var pageSize = Math.Clamp(query.PageSize, 1, 48);

        var products = _db.Products
            .AsNoTracking()
            .Include(p => p.Category)
            .Include(p => p.Manufacturer)
            .Include(p => p.Color)
            .Include(p => p.Storage)
            .Include(p => p.Condition)
            .Include(p => p.Material)
            .Include(p => p.Ram)
            .Include(p => p.Processor)
            .Include(p => p.ScreenType)
            .Include(p => p.ReleaseDate)
            .AsQueryable();

        if (query.CategoryId is > 0)
            products = products.Where(p => p.CategoryId == query.CategoryId);

        if (query.ManufacturerId is > 0)
            products = products.Where(p => p.ManufacturerId == query.ManufacturerId);

        if (query.MinPrice is > 0)
            products = products.Where(p => p.Price >= query.MinPrice);

        if (query.MaxPrice is > 0)
            products = products.Where(p => p.Price <= query.MaxPrice);

        if (query.InStock)
            products = products.Where(p => p.Stock > 0);

        if (query.MinRating is > 0)
            products = products.Where(p => p.Rating >= query.MinRating);

        if (!string.IsNullOrWhiteSpace(query.Search))
        {
            var text = query.Search.Trim();
            products = products.Where(p =>
                EF.Functions.Like(p.Name, $"%{text}%") ||
                EF.Functions.Like(p.Description, $"%{text}%") ||
                (p.Manufacturer != null && EF.Functions.Like(p.Manufacturer.Name, $"%{text}%")));
        }

        products = query.Sort switch
        {
            "cheap" => products.OrderBy(p => p.Price),
            "expensive" => products.OrderByDescending(p => p.Price),
            "name" => products.OrderBy(p => p.Name),
            "new" => products.OrderByDescending(p => p.ReleaseDateId).ThenByDescending(p => p.Id),
            _ => products.OrderByDescending(p => p.Rating).ThenByDescending(p => p.ReviewsCount)
        };

        var total = await products.CountAsync();
        var items = await products
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        var totalPages = total == 0 ? 1 : (int)Math.Ceiling(total / (double)pageSize);
        if (page > totalPages)
        {
            page = totalPages;
            items = await products.Skip((page - 1) * pageSize).Take(pageSize).ToListAsync();
        }

        return new PagedResult<Product>(items, total, page, pageSize, totalPages);
    }

    public Task<Product?> GetById(int id) =>
        _db.Products
            .AsNoTracking()
            .Include(p => p.Category)
            .Include(p => p.Manufacturer)
            .Include(p => p.Color)
            .Include(p => p.Storage)
            .Include(p => p.Condition)
            .Include(p => p.Material)
            .Include(p => p.Ram)
            .Include(p => p.Processor)
            .Include(p => p.ScreenType)
            .Include(p => p.ReleaseDate)
            .FirstOrDefaultAsync(p => p.Id == id);
}
