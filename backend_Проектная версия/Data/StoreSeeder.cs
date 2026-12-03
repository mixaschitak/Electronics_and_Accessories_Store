using System.Text.Json;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Models;

namespace Electronics_and_Accessories_Store.Data;

public static class StoreSeeder
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true
    };

    public static async Task SeedAsync(AppDbContext db, string contentRoot, CancellationToken ct = default)
    {
        await SeedUsersAsync(db);

        if (await db.Products.AnyAsync(ct))
            return;

        var path = Path.Combine(contentRoot, "Data", "catalog.json");
        if (!File.Exists(path))
            path = Path.Combine(AppContext.BaseDirectory, "Data", "catalog.json");
        if (!File.Exists(path))
            return;

        await using var stream = File.OpenRead(path);
        var catalog = await JsonSerializer.DeserializeAsync<CatalogFile>(stream, JsonOptions, ct);
        if (catalog?.Products is null || catalog.Products.Count == 0)
            return;

        foreach (var item in catalog.Products)
        {
            db.Products.Add(new Product
            {
                Name = item.Name,
                Description = item.Description,
                Price = item.Price,
                Stock = item.Stock,
                Rating = item.Rating,
                ReviewsCount = item.ReviewsCount,
                ImageUrl = item.ImageUrl,
                Specifications = item.Specifications ?? new Dictionary<string, string>(),
                CategoryId = item.CategoryId,
                ManufacturerId = item.ManufacturerId,
                ColorId = item.ColorId,
                StorageId = item.StorageId,
                ConditionId = item.ConditionId,
                MaterialId = item.MaterialId,
                RamId = item.RamId,
                ProcessorId = item.ProcessorId,
                ScreenTypeId = item.ScreenTypeId,
                ReleaseDateId = item.ReleaseDateId
            });
        }

        await db.SaveChangesAsync(ct);
    }

    private static async Task SeedUsersAsync(AppDbContext db)
    {
        var hasher = new PasswordHasher<User>();

        if (!await db.Users.AnyAsync(u => u.Role == Roles.Admin))
        {
            var admin = new User
            {
                Name = "Администратор",
                Email = "admin@amarket.ru",
                Phone = "+7 900 000-00-00",
                Role = Roles.Admin
            };
            admin.PasswordHash = hasher.HashPassword(admin, "admin123");
            db.Users.Add(admin);
        }

        if (!await db.Users.AnyAsync(u => u.Email == "demo@amarket.ru"))
        {
            var demo = new User
            {
                Name = "Демо Покупатель",
                Email = "demo@amarket.ru",
                Phone = "+7 900 111-22-33",
                Role = Roles.User
            };
            demo.PasswordHash = hasher.HashPassword(demo, "demo1234");
            db.Users.Add(demo);
        }

        await db.SaveChangesAsync();
    }

    private sealed class CatalogFile
    {
        public List<CatalogItem>? Products { get; set; }
    }

    private sealed class CatalogItem
    {
        public string Name { get; set; } = "";
        public string Description { get; set; } = "";
        public int Price { get; set; }
        public int Stock { get; set; }
        public double Rating { get; set; }
        public int ReviewsCount { get; set; }
        public string ImageUrl { get; set; } = "";
        public Dictionary<string, string>? Specifications { get; set; }
        public int CategoryId { get; set; }
        public int ManufacturerId { get; set; }
        public int? ColorId { get; set; }
        public int? StorageId { get; set; }
        public int? ConditionId { get; set; }
        public int? MaterialId { get; set; }
        public int? RamId { get; set; }
        public int? ProcessorId { get; set; }
        public int? ScreenTypeId { get; set; }
        public int? ReleaseDateId { get; set; }
    }
}
