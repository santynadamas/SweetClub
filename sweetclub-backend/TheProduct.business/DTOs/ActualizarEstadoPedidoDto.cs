
using System.ComponentModel.DataAnnotations;

namespace TheProduct.business.DTOs
{
    public class ActualizarEstadoPedidoDto
    {
        [Required]
        public string Estado { get; set; } = string.Empty;
    }
}
