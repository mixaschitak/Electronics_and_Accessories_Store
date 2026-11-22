using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Models;

namespace Electronics_and_Accessories_Store.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Product> Products { get; set; } = null!;
        public DbSet<Color> Colors { get; set; } = null!;
        public DbSet<ReleaseDate> ReleaseDates { get; set; } = null!;
        public DbSet<Manufacturer> Manufacturers { get; set; } = null!;
        public DbSet<Storage> Storages { get; set; } = null!;
        public DbSet<Condition> Conditions { get; set; } = null!;
        public DbSet<Material> Materials { get; set; } = null!;
        public DbSet<Ram> Rams { get; set; } = null!;
        public DbSet<Processor> Processors { get; set; } = null!;
        public DbSet<ScreenType> ScreenTypes { get; set; } = null!;
        public DbSet<User> Users => Set<User>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<User>().HasIndex(u => u.Phone).IsUnique();

            modelBuilder.Entity<Color>().HasData(
                new Color { Id = 1, Name = "Черный" },
                new Color { Id = 2, Name = "Белый" },
                new Color { Id = 3, Name = "Синий" },
                new Color { Id = 4, Name = "Золотой" },
                new Color { Id = 5, Name = "Фиолетовый" }
            );

            modelBuilder.Entity<ReleaseDate>().HasData(
                new ReleaseDate { Id = 1, Name = "2019" },
                new ReleaseDate { Id = 2, Name = "2020" },
                new ReleaseDate { Id = 3, Name = "2021" },
                new ReleaseDate { Id = 4, Name = "2022" },
                new ReleaseDate { Id = 5, Name = "2023" },
                new ReleaseDate { Id = 6, Name = "2024" }
            );

            modelBuilder.Entity<Manufacturer>().HasData(
                new Manufacturer { Id = 1, Name = "Apple" },
                new Manufacturer { Id = 2, Name = "Samsung" },
                new Manufacturer { Id = 3, Name = "Xiaomi" },
                new Manufacturer { Id = 4, Name = "Google" },
                new Manufacturer { Id = 5, Name = "OnePlus" }
            );

            modelBuilder.Entity<Storage>().HasData(
                new Storage { Id = 1, Name = "64 ГБ" },
                new Storage { Id = 2, Name = "128 ГБ" },
                new Storage { Id = 3, Name = "256 ГБ" },
                new Storage { Id = 4, Name = "512 ГБ" }
            );

            modelBuilder.Entity<Condition>().HasData(
                new Condition { Id = 1, Name = "Новый" },
                new Condition { Id = 2, Name = "Б/У (отличное)" },
                new Condition { Id = 3, Name = "Восстановленный" }
            );

            modelBuilder.Entity<Material>().HasData(
                new Material { Id = 1, Name = "Стекло" },
                new Material { Id = 2, Name = "Пластик" },
                new Material { Id = 3, Name = "Металл" },
                new Material { Id = 4, Name = "Титан" }
            );

            modelBuilder.Entity<Ram>().HasData(
                new Ram { Id = 1, Name = "4 ГБ" },
                new Ram { Id = 2, Name = "6 ГБ" },
                new Ram { Id = 3, Name = "8 ГБ" },
                new Ram { Id = 4, Name = "12 ГБ" }
            );

            modelBuilder.Entity<Processor>().HasData(
                new Processor { Id = 1, Name = "Apple A15 Bionic" },
                new Processor { Id = 2, Name = "Snapdragon 888" },
                new Processor { Id = 3, Name = "Snapdragon 8 Gen 2" },
                new Processor { Id = 4, Name = "Google Tensor G2" },
                new Processor { Id = 5, Name = "Apple A17 Pro" }
            );

            modelBuilder.Entity<ScreenType>().HasData(
                new ScreenType { Id = 1, Name = "IPS LCD" },
                new ScreenType { Id = 2, Name = "OLED" },
                new ScreenType { Id = 3, Name = "AMOLED" },
                new ScreenType { Id = 4, Name = "LTPO AMOLED" }
            );

            modelBuilder.Entity<Product>().HasData(
                new Product { Id = 1, Name = "iPhone 13", Price = 1000, Stock = 5, ColorId = 2, StorageId = 2, ConditionId = 1, MaterialId = 1, RamId = 1, ProcessorId = 1, ScreenTypeId = 2, ReleaseDateId = 3, ManufacturerId = 1, ImageUrl = "/images/IPhone13.jpg" },
                new Product { Id = 2, Name = "Galaxy S21", Price = 800, Stock = 3, ColorId = 1, StorageId = 2, ConditionId = 2, MaterialId = 2, RamId = 3, ProcessorId = 2, ScreenTypeId = 3, ReleaseDateId = 3, ManufacturerId = 2, ImageUrl = "/images/GalaxyS21.jpeg" },
                new Product { Id = 3, Name = "iPhone 15 Pro Max", Price = 1500, Stock = 2, ColorId = 4, StorageId = 3, ConditionId = 1, MaterialId = 4, RamId = 3, ProcessorId = 5, ScreenTypeId = 4, ReleaseDateId = 5, ManufacturerId = 1, ImageUrl = "/images/Iphone15ProMax.jpg" },
                new Product { Id = 4, Name = "Xiaomi 13T Pro", Price = 700, Stock = 15, ColorId = 3, StorageId = 3, ConditionId = 1, MaterialId = 1, RamId = 4, ProcessorId = 3, ScreenTypeId = 3, ReleaseDateId = 5, ManufacturerId = 3, ImageUrl = "/images/Xiaomi13TPro.jpg" },
                new Product { Id = 5, Name = "Google Pixel 7", Price = 650, Stock = 8, ColorId = 1, StorageId = 2, ConditionId = 2, MaterialId = 2, RamId = 3, ProcessorId = 4, ScreenTypeId = 2, ReleaseDateId = 4, ManufacturerId = 4, ImageUrl = "/images/Pixel7.jpg" },
                new Product { Id = 6, Name = "OnePlus 11", Price = 750, Stock = 4, ColorId = 1, StorageId = 3, ConditionId = 1, MaterialId = 1, RamId = 4, ProcessorId = 3, ScreenTypeId = 3, ReleaseDateId = 5, ManufacturerId = 5, ImageUrl = "/images/OnePlus11.jpg" },
                new Product { Id = 7, Name = "Galaxy A54", Price = 350, Stock = 20, ColorId = 3, StorageId = 1, ConditionId = 1, MaterialId = 2, RamId = 2, ProcessorId = 2, ScreenTypeId = 3, ReleaseDateId = 5, ManufacturerId = 2, ImageUrl = "/images/GalaxyA54.jpg" },
                new Product { Id = 8, Name = "iPhone 12 mini", Price = 400, Stock = 1, ColorId = 5, StorageId = 1, ConditionId = 2, MaterialId = 1, RamId = 1, ProcessorId = 1, ScreenTypeId = 2, ReleaseDateId = 2, ManufacturerId = 1, ImageUrl = "/images/Iphone12Mini.jpg" },
                new Product { Id = 9, Name = "Galaxy Note 20", Price = 500, Stock = 3, ColorId = 4, StorageId = 2, ConditionId = 3, MaterialId = 1, RamId = 3, ProcessorId = 2, ScreenTypeId = 3, ReleaseDateId = 2, ManufacturerId = 2, ImageUrl = "/images/Note20.jpg" },
                new Product { Id = 10, Name = "Redmi Note 12", Price = 200, Stock = 50, ColorId = 1, StorageId = 2, ConditionId = 1, MaterialId = 2, RamId = 2, ProcessorId = 2, ScreenTypeId = 2, ReleaseDateId = 4, ManufacturerId = 3, ImageUrl = "/images/RedmiNote12.jpg" }
            );
        }
    }
}