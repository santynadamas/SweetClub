
using TheProduct.Data.Data;
using TheProduct.Data.Interfaces;
using TheProduct.Data.Models;

namespace TheProduct.Data.Repositories
{
    public class CategoriaRepository : ICategoriaRepository
    {
        private readonly TheProductDbContext _context;

        public CategoriaRepository(TheProductDbContext context)
        {
            _context = context;
        }

        public List<Categoria> ObtenerTodos()
        {
            return _context.Categorias.ToList();
        }

        public Categoria? ObtenerPorId(int id)
        {
            return _context.Categorias.Find(id);
        }

        public void Agregar(Categoria categoria)
        {
            _context.Categorias.Add(categoria);
            _context.SaveChanges();
        }

        public void Actualizar(Categoria categoria)
        {
            _context.Categorias.Update(categoria);
            _context.SaveChanges();
        }

        public void Eliminar(int id)
        {
            var categoria = _context.Categorias.Find(id);

            if (categoria != null)
            {
                _context.Categorias.Remove(categoria);
                _context.SaveChanges();
            }
        }
    }
}
