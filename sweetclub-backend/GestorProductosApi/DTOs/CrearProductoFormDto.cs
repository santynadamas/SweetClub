
using Microsoft.AspNetCore.Http;
using System.ComponentModel.DataAnnotations;

namespace TheProduct.presentation.DTOs
{
    public class CrearProductoFormDto
    {
        [Required(ErrorMessage = "El nombre es obligatorio")]
        [StringLength(100)]
        public string Nombre { get; set; } = string.Empty;

        public string? Descripcion { get; set; }

        [Range(typeof(decimal), "0.01", "999999999",
            ParseLimitsInInvariantCulture = true,
            ErrorMessage = "El precio debe ser mayor que cero")]
        public decimal Precio { get; set; }

        [Range(0, int.MaxValue,
            ErrorMessage = "El stock no puede ser negativo")]
        public int Stock { get; set; }

        [Range(1, int.MaxValue,
            ErrorMessage = "Debes seleccionar una categoría válida")]
        public int CategoriaId { get; set; }

        public IFormFile? Imagen { get; set; }
    }
}
