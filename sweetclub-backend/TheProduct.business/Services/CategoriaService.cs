
using TheProduct.business.DTOs;
using TheProduct.business.Interfaces;
using TheProduct.Data.Interfaces;
using TheProduct.Data.Models;

namespace TheProduct.business.Services
{
    public class CategoriaService : ICategoriaService
    {
        private readonly ICategoriaRepository _repository;
        private readonly IProductoRepository _productoRepository;

        public CategoriaService(
            ICategoriaRepository repository,
            IProductoRepository productoRepository)
        {
            _repository = repository;
            _productoRepository = productoRepository;
        }

        public List<CategoriaDto> ObtenerTodos()
        {
            return _repository.ObtenerTodos()
                .Select(c => new CategoriaDto
                {
                    Id = c.Id,
                    Nombre = c.Nombre,
                    Descripcion = c.Descripcion
                })
                .ToList();
        }

        public CategoriaDto? ObtenerPorId(int id)
        {
            var categoria = _repository.ObtenerPorId(id);

            if (categoria == null)
                return null;

            return new CategoriaDto
            {
                Id = categoria.Id,
                Nombre = categoria.Nombre,
                Descripcion = categoria.Descripcion
            };
        }

        public CategoriaDto Crear(CreateCategoriaDto categoriaDto)
        {
            var categoria = new Categoria
            {
                Nombre = categoriaDto.Nombre,
                Descripcion = categoriaDto.Descripcion
            };

            _repository.Agregar(categoria);

            return new CategoriaDto
            {
                Id = categoria.Id,
                Nombre = categoria.Nombre,
                Descripcion = categoria.Descripcion
            };
        }

        public bool Actualizar(int id, CreateCategoriaDto categoriaDto)
        {
            var categoria = _repository.ObtenerPorId(id);

            if (categoria == null)
                return false;

            categoria.Nombre = categoriaDto.Nombre;
            categoria.Descripcion = categoriaDto.Descripcion;

            _repository.Actualizar(categoria);

            return true;
        }

        public bool Eliminar(int id)
        {
            var categoria = _repository.ObtenerPorId(id);

            if (categoria == null)
            {
                Console.WriteLine($"No existe la categoría con ID: {id}");
                return false;
            }

            var productos = _productoRepository.ObtenerTodos();

            Console.WriteLine("--------------------------------");
            Console.WriteLine($"Categoría que se intenta eliminar: {id}");
            Console.WriteLine($"Cantidad total de productos: {productos.Count}");

            foreach (var producto in productos)
            {
                Console.WriteLine(
                    $"Producto ID: {producto.Id} | " +
                    $"Nombre: {producto.Nombre} | " +
                    $"Categoría ID: {producto.CategoriaId}"
                );
            }

            bool tieneProductos = productos.Any(p => p.CategoriaId == id);

            Console.WriteLine($"¿Tiene productos asociados?: {tieneProductos}");
            Console.WriteLine("--------------------------------");

            if (tieneProductos)
                return false;

            _repository.Eliminar(id);

            return true;
        }
    }
}
