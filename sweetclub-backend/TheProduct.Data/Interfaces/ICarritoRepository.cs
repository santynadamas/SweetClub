
using TheProduct.Data.Models;

namespace TheProduct.Data.Interfaces
{
    public interface ICarritoRepository
    {
        // Bloquear las operaciones de un mismo cliente
        void BloquearOperacionesCliente(string clienteId);

        // Obtener el carrito del cliente
        Carrito? ObtenerPorCliente(string clienteId);

        // Obtener el carrito bloqueando su fila
        Carrito? ObtenerPorClienteConBloqueo(string clienteId);

        Carrito? ObtenerPorId(int id);

        void Agregar(Carrito carrito);

        void Actualizar(Carrito carrito);

        void Eliminar(int id);
    }
}

