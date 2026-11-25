using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Data;
using Electronics_and_Accessories_Store.Dtos;
using Electronics_and_Accessories_Store.Models;

namespace Electronics_and_Accessories_Store.Services;

public class PhoneService
{
    private readonly AppDbContext _db;

    public PhoneService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Result> GetAll(string? search, int? colorId, int? storageId, int? manufacturerId)
    {
        var query = _db.Products
            .Include(p => p.Color)
            .Include(p => p.Storage)
            .Include(p => p.Condition)
            .Include(p => p.Material)
            .Include(p => p.Ram)
            .Include(p => p.Processor)
            .Include(p => p.ScreenType)
            .Include(p => p.ReleaseDate)
            .Include(p => p.Manufacturer)
            .AsQueryable();

        if (colorId != null) query = query.Where(p => p.ColorId == colorId);
        if (storageId != null) query = query.Where(p => p.StorageId == storageId);
        if (manufacturerId != null) query = query.Where(p => p.ManufacturerId == manufacturerId);

        var products = await query.ToListAsync();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var text = search.Trim();
            products = products
                .Where(p => p.Name.Contains(text, StringComparison.OrdinalIgnoreCase))
                .ToList();
        }

        return Result.Ok(products);
    }

    public async Task<Result> GetById(int id)
    {
        var product = await LoadProductWithDetails(id);

        if (product == null)
            return Result.NotFound("Телефон не найден");

        return Result.Ok(product);
    }

    public async Task<Result> Create(SavePhoneDto dto)
    {
        var check = await ValidateForeignKeys(dto);
        if (check != null)
            return check;

        var newProduct = new Product
        {
            Name = dto.Name,
            Price = dto.Price,
            Stock = dto.Stock,
            ColorId = dto.ColorId,
            StorageId = dto.StorageId,
            ConditionId = dto.ConditionId,
            MaterialId = dto.MaterialId,
            RamId = dto.RamId,
            ProcessorId = dto.ProcessorId,
            ScreenTypeId = dto.ScreenTypeId,
            ImageUrl = dto.ImageUrl ?? "",
            ReleaseDateId = dto.ReleaseDateId,
            ManufacturerId = dto.ManufacturerId
        };

        _db.Products.Add(newProduct);
        await _db.SaveChangesAsync();

        var productWithDetails = await LoadProductWithDetails(newProduct.Id);
        return Result.Created(productWithDetails!);
    }

    public async Task<Result> Update(int id, SavePhoneDto dto)
    {
        var product = await _db.Products.FindAsync(id);
        if (product == null)
            return Result.NotFound("Телефон не найден");

        var check = await ValidateForeignKeys(dto);
        if (check != null)
            return check;

        product.Name = dto.Name;
        product.Price = dto.Price;
        product.Stock = dto.Stock;
        product.ColorId = dto.ColorId;
        product.StorageId = dto.StorageId;
        product.ConditionId = dto.ConditionId;
        product.MaterialId = dto.MaterialId;
        product.RamId = dto.RamId;
        product.ProcessorId = dto.ProcessorId;
        product.ScreenTypeId = dto.ScreenTypeId;
        product.ImageUrl = dto.ImageUrl ?? product.ImageUrl;
        product.ReleaseDateId = dto.ReleaseDateId;
        product.ManufacturerId = dto.ManufacturerId;

        await _db.SaveChangesAsync();

        var productWithDetails = await LoadProductWithDetails(id);
        return Result.Ok(productWithDetails!);
    }

    public async Task<Result> Delete(int id)
    {
        var product = await _db.Products.FindAsync(id);
        if (product == null)
            return Result.NotFound("Телефон не найден");

        _db.Products.Remove(product);
        await _db.SaveChangesAsync();
        return Result.NoContent();
    }


    private Task<Product?> LoadProductWithDetails(int id)
    {
        return _db.Products
            .Include(p => p.Color)
            .Include(p => p.Storage)
            .Include(p => p.Condition)
            .Include(p => p.Material)
            .Include(p => p.Ram)
            .Include(p => p.Processor)
            .Include(p => p.ScreenType)
            .Include(p => p.ReleaseDate)
            .Include(p => p.Manufacturer)
            .FirstOrDefaultAsync(p => p.Id == id);
    }

    private async Task<Result?> ValidateForeignKeys(SavePhoneDto dto)
    {
        if (!await _db.Colors.AnyAsync(c => c.Id == dto.ColorId))
            return Result.BadRequest("Цвет не найден");

        if (!await _db.Storages.AnyAsync(s => s.Id == dto.StorageId))
            return Result.BadRequest("Объем памяти не найден");

        if (!await _db.Conditions.AnyAsync(c => c.Id == dto.ConditionId))
            return Result.BadRequest("Состояние не найдено");

        if (!await _db.Materials.AnyAsync(m => m.Id == dto.MaterialId))
            return Result.BadRequest("Материал не найден");

        if (!await _db.Rams.AnyAsync(r => r.Id == dto.RamId))
            return Result.BadRequest("Оперативная память не найдена");

        if (!await _db.Processors.AnyAsync(p => p.Id == dto.ProcessorId))
            return Result.BadRequest("Процессор не найден");

        if (!await _db.ScreenTypes.AnyAsync(s => s.Id == dto.ScreenTypeId))
            return Result.BadRequest("Тип экрана не найден");

        if (!await _db.ReleaseDates.AnyAsync(r => r.Id == dto.ReleaseDateId))
            return Result.BadRequest("Год выпуска не найден");

        if (!await _db.Manufacturers.AnyAsync(m => m.Id == dto.ManufacturerId))
            return Result.BadRequest("Производитель не найден");

        return null;
    }
}
