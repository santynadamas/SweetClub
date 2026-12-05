using System.ComponentModel.DataAnnotations;

namespace TheProduct.business.DTOs
{
    public class AgregarProductoCarritoDto
    {
        [Range(1, int.MaxValue,
            ErrorMessage = "Debes seleccionar un producto válido")]
        public int ProductoId { get; set; }

        [Range(1, int.MaxValue,
            ErrorMessage = "La cantidad debe ser mayor que cero")]
        public int Cantidad { get; set; }
    }
}