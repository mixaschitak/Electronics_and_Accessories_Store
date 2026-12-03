using System.ComponentModel.DataAnnotations;

namespace Electronics_and_Accessories_Store.Dtos
{
    public class RegisterDto
    {
        [Required(ErrorMessage = "Имя обязательно")]
        public string Name { get; set; } = "";

        [Required(ErrorMessage = "Почта обязательна")]
        [EmailAddress(ErrorMessage = "Некорректная почта")]
        public string Email { get; set; } = "";

        [Required(ErrorMessage = "Телефон обязателен")]
        public string Phone { get; set; } = "";

        [Required(ErrorMessage = "Пароль обязателен")]
        [MinLength(4, ErrorMessage = "Пароль не короче 4 символов")]
        public string Password { get; set; } = "";
    }
}
