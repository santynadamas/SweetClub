
namespace TheProduct.Data.Models
{
    public class Carrito
    {
        public int Id { get; set; }

        public string ClienteId { get; set; } = string.Empty;

        public DateTime FechaCreacion { get; set; } = DateTime.UtcNow;

        public DateTime? FechaActualizacion { get; set; }

        public ICollection<DetalleCarrito> Detalles { get; set; }
            = new List<DetalleCarrito>();
    }
}
