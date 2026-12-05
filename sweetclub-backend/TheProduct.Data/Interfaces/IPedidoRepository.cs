
using TheProduct.Data.Models;

namespace TheProduct.Data.Interfaces
{
    public interface IPedidoRepository
    {
        List<Pedido> ObtenerTodos();

        List<Pedido> ObtenerPorCliente(string clienteId);

        Pedido? ObtenerPorId(int id);

        void Agregar(Pedido pedido);

        void Actualizar(Pedido pedido);
    }
}
