using System.ComponentModel.DataAnnotations;

namespace Electronics_and_Accessories_Store.Dtos
{
    public class SavePhoneDto
    {
        [Required(ErrorMessage = "Название обязательно")]
        [StringLength(40, ErrorMessage = "Не длиннее 40 символов")]
        public string Name { get; set; } = "";

        [Range(1, 100000, ErrorMessage = "Цена от 1 до 100000")]
        public int Price { get; set; }
        
        public int Stock { get; set; } = 10; // Остаток

        [Range(1, int.MaxValue, ErrorMessage = "Укажите номер цвета")]
        public int ColorId { get; set; }

        // Новые поля для DTO
        [Range(1, int.MaxValue, ErrorMessage = "Укажите объем памяти")]
        public int StorageId { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Укажите состояние")]
        public int ConditionId { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Укажите материал")]
        public int MaterialId { get; set; }

        public string? ImageUrl { get; set; }
        public int ReleaseDateId { get; set; }
        public int ManufacturerId { get; set; }
    }
}