
using System.ComponentModel.DataAnnotations;

namespace TheProduct.business.DTOs
{
    public class CreateCategoriaDto
    {
        [Required(ErrorMessage = "El nombre es obligatorio")]
        [StringLength(100)]
        public string Nombre { get; set; } = string.Empty;

        public string? Descripcion { get; set; }
    }
}
