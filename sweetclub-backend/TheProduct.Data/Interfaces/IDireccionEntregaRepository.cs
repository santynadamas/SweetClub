
using TheProduct.Data.Models;

namespace TheProduct.Data.Interfaces
{
    public interface IDireccionEntregaRepository
    {
        // Bloquear las operaciones de direcciones del mismo cliente
        void BloquearOperacionesCliente(string clienteId);

        List<DireccionEntrega> ObtenerPorCliente(string clienteId);

        DireccionEntrega? ObtenerPorId(int id, string clienteId);

        void Agregar(DireccionEntrega direccion);

        void Actualizar(DireccionEntrega direccion);

        void Eliminar(DireccionEntrega direccion);
    }
}

