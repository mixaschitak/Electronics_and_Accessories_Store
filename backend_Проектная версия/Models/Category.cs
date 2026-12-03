using System.Text.Json.Serialization;

namespace Electronics_and_Accessories_Store.Models
{
    public class Category
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public string Slug { get; set; } = "";

        [JsonIgnore]
        public List<Product> Products { get; set; } = new();
    }
}
