
namespace TheProduct.business.DTOs
{
    public class PedidoDto
    {
        public int Id { get; set; }

        public DateTime FechaPedido { get; set; }

        public string Estado { get; set; } = string.Empty;

        public decimal Total { get; set; }

        // Datos de la dirección utilizada en el pedido
        public string NombreDestinatario { get; set; } = string.Empty;

        public string PaisEntrega { get; set; } = string.Empty;

        public string DepartamentoEntrega { get; set; } = string.Empty;

        public string CiudadEntrega { get; set; } = string.Empty;

        public string BarrioEntrega { get; set; } = string.Empty;

        public string CalleEntrega { get; set; } = string.Empty;

        public string NumeroCasaEntrega { get; set; } = string.Empty;

        public string? ReferenciaEntrega { get; set; }

        public string TelefonoEntrega { get; set; } = string.Empty;

        public List<DetallePedidoDto> Detalles { get; set; }
            = new List<DetallePedidoDto>();
    }
}
