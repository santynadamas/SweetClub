
using TheProduct.business.DTOs;

namespace TheProduct.business.Interfaces
{
    public interface IPedidoService
    {
        // Confirmar compra desde el carrito con una dirección seleccionada
        PedidoDto ConfirmarCompra(string clienteId, int direccionEntregaId);

        // Consultar pedidos del cliente
        List<PedidoDto> ObtenerPorCliente(string clienteId);

        // Consultar un pedido del cliente
        PedidoDto? ObtenerPorIdCliente(int pedidoId, string clienteId);

        // Cancelar un pedido pendiente
        bool CancelarPedido(int pedidoId, string clienteId);

        // Consultas del administrador
        List<PedidoDto> ObtenerTodos();

        PedidoDto? ObtenerPorId(int pedidoId);

        // Actualizar estado del pedido
        bool ActualizarEstado(
            int pedidoId,
            ActualizarEstadoPedidoDto estadoDto);
    }
}
