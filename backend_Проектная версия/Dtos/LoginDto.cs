using System.ComponentModel.DataAnnotations;

namespace Electronics_and_Accessories_Store.Dtos
{
    public class LoginDto
    {

        public string? Login { get; set; }
        public string? Email { get; set; }
        public string? Phone { get; set; }

        [Required(ErrorMessage = "Пароль обязателен")]
        public string Password { get; set; } = "";
    }
}
