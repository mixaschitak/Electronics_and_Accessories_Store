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
        
        [Range(0, 10000, ErrorMessage = "Количество на складе от 0 до 10000")]
        public int Stock { get; set; } = 10;

        [Range(1, int.MaxValue, ErrorMessage = "Укажите номер цвета")]
        public int ColorId { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Укажите объем памяти")]
        public int StorageId { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Укажите состояние")]
        public int ConditionId { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Укажите материал")]
        public int MaterialId { get; set; }
        
        [Range(1, int.MaxValue, ErrorMessage = "Укажите оперативную память")]
        public int RamId { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Укажите процессор")]
        public int ProcessorId { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Укажите тип экрана")]
        public int ScreenTypeId { get; set; }

        public string? ImageUrl { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Укажите год выпуска")]
        public int ReleaseDateId { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Укажите производителя")]
        public int ManufacturerId { get; set; }
    }
}