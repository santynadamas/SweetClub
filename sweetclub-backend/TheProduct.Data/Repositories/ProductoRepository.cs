
using Microsoft.EntityFrameworkCore;
using TheProduct.Data.Data;
using TheProduct.Data.Interfaces;
using TheProduct.Data.Models;

namespace TheProduct.Data.Repositories
{
    public class ProductoRepository : IProductoRepository
    {
        private readonly TheProductDbContext _context;

        public ProductoRepository(TheProductDbContext context)
        {
            _context = context;
        }

        public List<Producto> ObtenerTodos()
        {
            return _context.Productos
                .Include(p => p.Categoria)
                .ToList();
        }

        public Producto? ObtenerPorId(int id)
        {
            return _context.Productos
                .Include(p => p.Categoria)
                .FirstOrDefault(p => p.Id == id);
        }

        public void Agregar(Producto producto)
        {
            _context.Productos.Add(producto);
            _context.SaveChanges();
        }

        public void Actualizar(Producto producto)
        {
            _context.Productos.Update(producto);
            _context.SaveChanges();
        }

        public void Eliminar(int id)
        {
            var producto = _context.Productos
                .FirstOrDefault(p => p.Id == id);

            if (producto != null)
            {
                _context.Productos.Remove(producto);
                _context.SaveChanges();
            }
        }

        public bool DescontarStockSiDisponible(int productoId, int cantidad)
        {
            if (cantidad <= 0)
            {
                return false;
            }

            int filasAfectadas = _context.Productos
                .Where(p =>
                    p.Id == productoId &&
                    p.EstaActivo &&
                    p.Stock >= cantidad)
                .ExecuteUpdate(setters => setters
                    .SetProperty(
                        p => p.Stock,
                        p => p.Stock - cantidad));

            return filasAfectadas == 1;
        }
    }
}

