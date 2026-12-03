using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Models;

namespace Electronics_and_Accessories_Store.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Product> Products { get; set; } = null!;
        public DbSet<Category> Categories { get; set; } = null!;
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
            modelBuilder.Entity<User>().HasIndex(u => u.Email).IsUnique();
            modelBuilder.Entity<User>().HasIndex(u => u.Phone).IsUnique();

            modelBuilder.Entity<Product>().HasIndex(p => p.CategoryId);
            modelBuilder.Entity<Product>().HasIndex(p => p.ManufacturerId);

            modelBuilder.Entity<Category>().HasData(
                new Category { Id = 1, Name = "Комплектующие для ПК", Slug = "pc" },
                new Category { Id = 2, Name = "Смартфоны и планшеты", Slug = "mobile" },
                new Category { Id = 3, Name = "Периферия", Slug = "peripherals" },
                new Category { Id = 4, Name = "Аксессуары", Slug = "accessories" }
            );

            modelBuilder.Entity<Color>().HasData(
                new Color { Id = 1, Name = "Черный" },
                new Color { Id = 2, Name = "Белый" },
                new Color { Id = 3, Name = "Синий" },
                new Color { Id = 4, Name = "Золотой" },
                new Color { Id = 5, Name = "Фиолетовый" },
                new Color { Id = 6, Name = "Серебристый" },
                new Color { Id = 7, Name = "Серый" },
                new Color { Id = 8, Name = "Красный" }
            );

            modelBuilder.Entity<ReleaseDate>().HasData(
                new ReleaseDate { Id = 1, Name = "2019" },
                new ReleaseDate { Id = 2, Name = "2020" },
                new ReleaseDate { Id = 3, Name = "2021" },
                new ReleaseDate { Id = 4, Name = "2022" },
                new ReleaseDate { Id = 5, Name = "2023" },
                new ReleaseDate { Id = 6, Name = "2024" },
                new ReleaseDate { Id = 7, Name = "2025" }
            );

            modelBuilder.Entity<Manufacturer>().HasData(
                new Manufacturer { Id = 1, Name = "Apple" },
                new Manufacturer { Id = 2, Name = "Samsung" },
                new Manufacturer { Id = 3, Name = "Xiaomi" },
                new Manufacturer { Id = 4, Name = "Google" },
                new Manufacturer { Id = 5, Name = "OnePlus" },
                new Manufacturer { Id = 6, Name = "ASUS" },
                new Manufacturer { Id = 7, Name = "Lenovo" },
                new Manufacturer { Id = 8, Name = "Logitech" },
                new Manufacturer { Id = 9, Name = "Razer" },
                new Manufacturer { Id = 10, Name = "HyperX" },
                new Manufacturer { Id = 11, Name = "Kingston" },
                new Manufacturer { Id = 12, Name = "Intel" },
                new Manufacturer { Id = 13, Name = "AMD" },
                new Manufacturer { Id = 14, Name = "MSI" },
                new Manufacturer { Id = 15, Name = "JBL" },
                new Manufacturer { Id = 16, Name = "Anker" },
                new Manufacturer { Id = 17, Name = "Baseus" },
                new Manufacturer { Id = 18, Name = "Huawei" },
                new Manufacturer { Id = 19, Name = "Honor" },
                new Manufacturer { Id = 20, Name = "Realme" },
                new Manufacturer { Id = 21, Name = "NVIDIA" },
                new Manufacturer { Id = 22, Name = "Sony" }
            );

            modelBuilder.Entity<Storage>().HasData(
                new Storage { Id = 1, Name = "64 ГБ" },
                new Storage { Id = 2, Name = "128 ГБ" },
                new Storage { Id = 3, Name = "256 ГБ" },
                new Storage { Id = 4, Name = "512 ГБ" },
                new Storage { Id = 5, Name = "1 ТБ" },
                new Storage { Id = 6, Name = "2 ТБ" }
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
                new Material { Id = 4, Name = "Титан" },
                new Material { Id = 5, Name = "Алюминий" }
            );

            modelBuilder.Entity<Ram>().HasData(
                new Ram { Id = 1, Name = "4 ГБ" },
                new Ram { Id = 2, Name = "6 ГБ" },
                new Ram { Id = 3, Name = "8 ГБ" },
                new Ram { Id = 4, Name = "12 ГБ" },
                new Ram { Id = 5, Name = "16 ГБ" },
                new Ram { Id = 6, Name = "32 ГБ" },
                new Ram { Id = 7, Name = "64 ГБ" }
            );

            modelBuilder.Entity<Processor>().HasData(
                new Processor { Id = 1, Name = "Apple A15 Bionic" },
                new Processor { Id = 2, Name = "Snapdragon 888" },
                new Processor { Id = 3, Name = "Snapdragon 8 Gen 2" },
                new Processor { Id = 4, Name = "Google Tensor G2" },
                new Processor { Id = 5, Name = "Apple A17 Pro" },
                new Processor { Id = 6, Name = "Snapdragon 8 Gen 3" },
                new Processor { Id = 7, Name = "Dimensity 9200" },
                new Processor { Id = 8, Name = "Apple A16 Bionic" },
                new Processor { Id = 9, Name = "Exynos 2200" },
                new Processor { Id = 10, Name = "Kirin 9000S" }
            );

            modelBuilder.Entity<ScreenType>().HasData(
                new ScreenType { Id = 1, Name = "IPS LCD" },
                new ScreenType { Id = 2, Name = "OLED" },
                new ScreenType { Id = 3, Name = "AMOLED" },
                new ScreenType { Id = 4, Name = "LTPO AMOLED" },
                new ScreenType { Id = 5, Name = "Super Retina XDR" }
            );
        }
    }
}
