
using TheProduct.business.DTOs;

namespace TheProduct.business.Interfaces
{
    public interface ICategoriaService
    {
        List<CategoriaDto> ObtenerTodos();

        CategoriaDto? ObtenerPorId(int id);

        CategoriaDto Crear(CreateCategoriaDto categoriaDto);

        bool Actualizar(int id, CreateCategoriaDto categoriaDto);

        bool Eliminar(int id);
    }
}
