
using System.ComponentModel.DataAnnotations;

namespace TheProduct.business.DTOs
{
    public class RegisterDto
    {
        [Required(ErrorMessage = "El nombre completo es obligatorio")]
        [MaxLength(150)]
        public string NombreCompleto { get; set; } = string.Empty;

        [Required(ErrorMessage = "El correo electrónico es obligatorio")]
        [EmailAddress(ErrorMessage = "El correo electrónico no es válido")]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "La contraseña es obligatoria")]
        [MinLength(8, ErrorMessage = "La contraseña debe tener al menos 8 caracteres")]
        public string Password { get; set; } = string.Empty;
    }
}
