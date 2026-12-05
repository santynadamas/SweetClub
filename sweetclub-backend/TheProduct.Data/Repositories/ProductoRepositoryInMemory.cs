
using TheProduct.Data.Interfaces;
using TheProduct.Data.Models;

namespace TheProduct.Data.Repositories
{
    public class ProductoRepositoryInMemory : IProductoRepository
    {
        private readonly List<Producto> _productos = new();

        public List<Producto> ObtenerTodos()
        {
            return _productos;
        }

        public Producto? ObtenerPorId(int id)
        {
            return _productos.FirstOrDefault(p => p.Id == id);
        }

        public void Agregar(Producto producto)
        {
            producto.Id = _productos.Count == 0
                ? 1
                : _productos.Max(p => p.Id) + 1;

            _productos.Add(producto);
        }

        public void Actualizar(Producto producto)
        {
            var existente = ObtenerPorId(producto.Id);

            if (existente != null)
            {
                existente.Nombre = producto.Nombre;
                existente.Precio = producto.Precio;
                existente.Categoria = producto.Categoria;
                existente.EstaActivo = producto.EstaActivo;
                existente.Stock = producto.Stock;
            }
        }

        public void Eliminar(int id)
        {
            var producto = ObtenerPorId(id);

            if (producto != null)
            {
                _productos.Remove(producto);
            }
        }

        public bool DescontarStockSiDisponible(int productoId, int cantidad)
        {
            if (cantidad <= 0)
            {
                return false;
            }

            var producto = ObtenerPorId(productoId);

            if (producto == null ||
                !producto.EstaActivo ||
                producto.Stock < cantidad)
            {
                return false;
            }

            producto.Stock -= cantidad;

            return true;
        }
    }
}
