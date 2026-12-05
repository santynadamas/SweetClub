
using TheProduct.business.DTOs;

namespace TheProduct.business.Interfaces
{
    public interface IProductoService
    {
        List<ProductoDto> ObtenerTodos();

        ProductoDto? ObtenerPorId(int id);

        ProductoDto Crear(CreateProductoDto productoDto);

        Task<ProductoDto> CrearAsync(
            CreateProductoDto productoDto,
            Stream? imagen,
            string? nombreArchivo);

        bool Actualizar(int id, CreateProductoDto productoDto);

        Task<bool> ActualizarImagenAsync(
            int id,
            Stream imagen,
            string nombreArchivo);

        bool Eliminar(int id);

        Task<bool> EliminarAsync(int id);
    }
}
