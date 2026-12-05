
namespace TheProduct.Data.Models
{
    public class Pedido
    {
        public int Id { get; set; }

        public string ClienteId { get; set; } = string.Empty;

        public DateTime FechaPedido { get; set; } = DateTime.UtcNow;

        public string Estado { get; set; } = "Pendiente";

        public decimal Total { get; set; }

        // Copia de la dirección utilizada en el pedido
        public string NombreDestinatario { get; set; } = string.Empty;

        public string PaisEntrega { get; set; } = string.Empty;

        public string DepartamentoEntrega { get; set; } = string.Empty;

        public string CiudadEntrega { get; set; } = string.Empty;

        public string BarrioEntrega { get; set; } = string.Empty;

        public string CalleEntrega { get; set; } = string.Empty;

        public string NumeroCasaEntrega { get; set; } = string.Empty;

        public string? ReferenciaEntrega { get; set; }

        public string TelefonoEntrega { get; set; } = string.Empty;

        public ICollection<DetallePedido> Detalles { get; set; }
            = new List<DetallePedido>();
    }
}

