
namespace TheProduct.business.DTOs
{
    public class DetallePedidoDto
    {
        public int Id { get; set; }

        public int ProductoId { get; set; }

        public string NombreProducto { get; set; } = string.Empty;

        public string CategoriaNombre { get; set; } = string.Empty;

        public decimal PrecioUnitario { get; set; }

        public int Cantidad { get; set; }

        public decimal Subtotal { get; set; }
    }
}
