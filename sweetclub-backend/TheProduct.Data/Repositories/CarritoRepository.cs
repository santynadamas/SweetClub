
using Microsoft.EntityFrameworkCore;
using TheProduct.Data.Data;
using TheProduct.Data.Interfaces;
using TheProduct.Data.Models;

namespace TheProduct.Data.Repositories
{
    public class CarritoRepository : ICarritoRepository
    {
        private readonly TheProductDbContext _context;

        public CarritoRepository(TheProductDbContext context)
        {
            _context = context;
        }

        // Bloquear las operaciones del mismo cliente
        // mediante el registro del usuario en PostgreSQL.
        public void BloquearOperacionesCliente(string clienteId)
        {
            _context.Database.ExecuteSqlInterpolated($@"
                SELECT 1
                FROM ""AspNetUsers""
                WHERE ""Id"" = {clienteId}
                FOR UPDATE");
        }

        public Carrito? ObtenerPorCliente(string clienteId)
        {
            return _context.Carritos
                .Include(c => c.Detalles)
                .ThenInclude(d => d.Producto)
                .FirstOrDefault(c => c.ClienteId == clienteId);
        }

        // Obtener el carrito bloqueando su fila en PostgreSQL
        public Carrito? ObtenerPorClienteConBloqueo(string clienteId)
        {
            var carritoBloqueado = _context.Carritos
                .FromSqlInterpolated($@"
                    SELECT *
                    FROM ""Carritos""
                    WHERE ""ClienteId"" = {clienteId}
                    FOR UPDATE")
                .ToList()
                .FirstOrDefault();

            if (carritoBloqueado == null)
            {
                return null;
            }

            return ObtenerPorId(carritoBloqueado.Id);
        }

        public Carrito? ObtenerPorId(int id)
        {
            return _context.Carritos
                .Include(c => c.Detalles)
                .ThenInclude(d => d.Producto)
                .FirstOrDefault(c => c.Id == id);
        }

        public void Agregar(Carrito carrito)
        {
            _context.Carritos.Add(carrito);
            _context.SaveChanges();
        }

        public void Actualizar(Carrito carrito)
        {
            _context.Carritos.Update(carrito);
            _context.SaveChanges();
        }

        public void Eliminar(int id)
        {
            var carrito = _context.Carritos
                .FirstOrDefault(c => c.Id == id);

            if (carrito != null)
            {
                _context.Carritos.Remove(carrito);
                _context.SaveChanges();
            }
        }
    }
}

