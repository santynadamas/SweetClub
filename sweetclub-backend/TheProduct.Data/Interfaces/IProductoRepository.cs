
using TheProduct.Data.Models;

namespace TheProduct.Data.Interfaces
{
    public interface IProductoRepository
    {
        List<Producto> ObtenerTodos();

        Producto? ObtenerPorId(int id);

        void Agregar(Producto producto);

        void Actualizar(Producto producto);

        void Eliminar(int id);

        bool DescontarStockSiDisponible(int productoId, int cantidad);
    }
}
