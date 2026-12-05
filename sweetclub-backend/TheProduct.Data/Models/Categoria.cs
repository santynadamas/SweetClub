
namespace TheProduct.Data.Models
{
    public class Categoria
    {
        public int Id { get; set; }

        public string Nombre { get; set; } = string.Empty;

        public string? Descripcion { get; set; }

        // Relación: una categoría puede tener muchos productos.
        public ICollection<Producto> Productos { get; set; } = new List<Producto>();
    }
}
