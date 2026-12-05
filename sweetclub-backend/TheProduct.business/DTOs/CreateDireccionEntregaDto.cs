
using System.ComponentModel.DataAnnotations;

namespace TheProduct.business.DTOs
{
    public class CreateDireccionEntregaDto
    {
        [Required(ErrorMessage = "El nombre del destinatario es obligatorio")]
        [StringLength(100)]
        public string NombreDestinatario { get; set; } = string.Empty;

        [Required(ErrorMessage = "El país es obligatorio")]
        [StringLength(100)]
        public string Pais { get; set; } = "Paraguay";

        [Required(ErrorMessage = "El departamento es obligatorio")]
        [StringLength(100)]
        public string Departamento { get; set; } = string.Empty;

        [Required(ErrorMessage = "La ciudad es obligatoria")]
        [StringLength(100)]
        public string Ciudad { get; set; } = string.Empty;

        [Required(ErrorMessage = "El barrio es obligatorio")]
        [StringLength(100)]
        public string Barrio { get; set; } = string.Empty;

        [Required(ErrorMessage = "La calle es obligatoria")]
        [StringLength(150)]
        public string Calle { get; set; } = string.Empty;

        [Required(ErrorMessage = "El número de casa es obligatorio")]
        [StringLength(20)]
        public string NumeroCasa { get; set; } = string.Empty;

        [StringLength(250)]
        public string? Referencia { get; set; }

        [Required(ErrorMessage = "El teléfono es obligatorio")]
        [Phone(ErrorMessage = "El teléfono no tiene un formato válido")]
        [StringLength(30)]
        public string Telefono { get; set; } = string.Empty;

        public bool EsPrincipal { get; set; }
    }
}
