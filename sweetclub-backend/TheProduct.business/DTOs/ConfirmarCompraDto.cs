
using System.ComponentModel.DataAnnotations;

namespace TheProduct.business.DTOs
{
    public class ConfirmarCompraDto
    {
        [Range(1, int.MaxValue, ErrorMessage = "Debes seleccionar una dirección de entrega válida.")]
        public int DireccionEntregaId { get; set; }
    }
}
