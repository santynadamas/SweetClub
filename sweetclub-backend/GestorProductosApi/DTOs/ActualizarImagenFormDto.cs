
using Microsoft.AspNetCore.Http;
using System.ComponentModel.DataAnnotations;

namespace TheProduct.presentation.DTOs
{
    public class ActualizarImagenFormDto
    {
        [Required(ErrorMessage = "Debes seleccionar una imagen.")]
        public IFormFile Imagen { get; set; } = null!;
    }
}
