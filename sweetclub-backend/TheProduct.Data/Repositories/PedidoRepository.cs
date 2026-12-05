
using Microsoft.EntityFrameworkCore;
using TheProduct.Data.Data;
using TheProduct.Data.Interfaces;
using TheProduct.Data.Models;

namespace TheProduct.Data.Repositories
{
    public class PedidoRepository : IPedidoRepository
    {
        private readonly TheProductDbContext _context;

        public PedidoRepository(TheProductDbContext context)
        {
            _context = context;
        }

        public List<Pedido> ObtenerTodos()
        {
            return _context.Pedidos
                .Include(p => p.Detalles)
                .OrderByDescending(p => p.FechaPedido)
                .ToList();
        }

        public List<Pedido> ObtenerPorCliente(string clienteId)
        {
            return _context.Pedidos
                .Include(p => p.Detalles)
                .Where(p => p.ClienteId == clienteId)
                .OrderByDescending(p => p.FechaPedido)
                .ToList();
        }

        public Pedido? ObtenerPorId(int id)
        {
            return _context.Pedidos
                .Include(p => p.Detalles)
                .FirstOrDefault(p => p.Id == id);
        }

        public void Agregar(Pedido pedido)
        {
            _context.Pedidos.Add(pedido);
            _context.SaveChanges();
        }

        public void Actualizar(Pedido pedido)
        {
            _context.Pedidos.Update(pedido);
            _context.SaveChanges();
        }
    }
}
