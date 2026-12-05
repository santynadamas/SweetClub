
using System.ComponentModel.DataAnnotations;

namespace TheProduct.business.DTOs
{
    public class CambiarContrasenaDto
    {
        [Required(ErrorMessage = "La contraseña actual es obligatoria")]
        public string ContrasenaActual { get; set; } = string.Empty;

        [Required(ErrorMessage = "La nueva contraseña es obligatoria")]
        [MinLength(8, ErrorMessage = "La nueva contraseña debe tener al menos 8 caracteres")]
        public string ContrasenaNueva { get; set; } = string.Empty;

        [Required(ErrorMessage = "Debés confirmar la nueva contraseña")]
        [Compare(
            nameof(ContrasenaNueva),
            ErrorMessage = "Las contraseñas nuevas no coinciden"
        )]
        public string ConfirmarContrasenaNueva { get; set; } = string.Empty;
    }
}
