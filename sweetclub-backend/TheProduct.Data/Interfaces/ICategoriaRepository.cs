
using TheProduct.Data.Models;

namespace TheProduct.Data.Interfaces
{
    public interface ICategoriaRepository
    {
        List<Categoria> ObtenerTodos();

        Categoria? ObtenerPorId(int id);

        void Agregar(Categoria categoria);

        void Actualizar(Categoria categoria);

        void Eliminar(int id);
    }
}
