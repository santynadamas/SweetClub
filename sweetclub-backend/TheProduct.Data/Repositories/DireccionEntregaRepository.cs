
using Microsoft.EntityFrameworkCore;
using TheProduct.Data.Data;
using TheProduct.Data.Interfaces;
using TheProduct.Data.Models;

namespace TheProduct.Data.Repositories
{
    public class DireccionEntregaRepository : IDireccionEntregaRepository
    {
        private readonly TheProductDbContext _context;

        public DireccionEntregaRepository(TheProductDbContext context)
        {
            _context = context;
        }

        // Bloquear las operaciones del mismo cliente
        // mediante su registro en PostgreSQL.
        public void BloquearOperacionesCliente(string clienteId)
        {
            _context.Database.ExecuteSqlInterpolated($@"
                SELECT 1
                FROM ""AspNetUsers""
                WHERE ""Id"" = {clienteId}
                FOR UPDATE");
        }

        public List<DireccionEntrega> ObtenerPorCliente(string clienteId)
        {
            return _context.DireccionesEntrega
                .Where(d => d.ClienteId == clienteId)
                .OrderByDescending(d => d.EsPrincipal)
                .ThenByDescending(d => d.FechaCreacion)
                .ToList();
        }

        public DireccionEntrega? ObtenerPorId(int id, string clienteId)
        {
            return _context.DireccionesEntrega
                .FirstOrDefault(d => d.Id == id && d.ClienteId == clienteId);
        }

        public void Agregar(DireccionEntrega direccion)
        {
            _context.DireccionesEntrega.Add(direccion);
            _context.SaveChanges();
        }

        public void Actualizar(DireccionEntrega direccion)
        {
            _context.DireccionesEntrega.Update(direccion);
            _context.SaveChanges();
        }

        public void Eliminar(DireccionEntrega direccion)
        {
            _context.DireccionesEntrega.Remove(direccion);
            _context.SaveChanges();
        }
    }
}
