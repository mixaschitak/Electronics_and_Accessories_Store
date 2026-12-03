using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json;
using System.Text.Json.Serialization;
namespace Electronics_and_Accessories_Store.Models
{
    public class Product
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public string Description { get; set; } = "";
        public int Price { get; set; }
        public int Stock { get; set; } = 10;
        public double Rating { get; set; } = 4.5;
        public int ReviewsCount { get; set; }
        public string ImageUrl { get; set; } = "";

        [JsonIgnore]
        public string SpecificationsJson { get; set; } = "{}";

        [NotMapped]
        public Dictionary<string, string> Specifications
        {
            get => JsonSerializer.Deserialize<Dictionary<string, string>>(SpecificationsJson) ?? new();
            set => SpecificationsJson = JsonSerializer.Serialize(value ?? new Dictionary<string, string>());
        }

        public int CategoryId { get; set; }
        public Category? Category { get; set; }

        public int ManufacturerId { get; set; }
        public Manufacturer? Manufacturer { get; set; }

        public int? ColorId { get; set; }
        public Color? Color { get; set; }

        public int? StorageId { get; set; }
        public Storage? Storage { get; set; }

        public int? ConditionId { get; set; }
        public Condition? Condition { get; set; }

        public int? MaterialId { get; set; }
        public Material? Material { get; set; }

        public int? RamId { get; set; }
        public Ram? Ram { get; set; }

        public int? ProcessorId { get; set; }
        public Processor? Processor { get; set; }

        public int? ScreenTypeId { get; set; }
        public ScreenType? ScreenType { get; set; }

        public int? ReleaseDateId { get; set; }
        public ReleaseDate? ReleaseDate { get; set; }
    }
}
