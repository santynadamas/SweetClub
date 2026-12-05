
using System;

namespace TheProduct.Data.Models
{
    public class Producto
    {
        public int Id { get; set; }

        public string Nombre { get; set; } = string.Empty;

        public string? Descripcion { get; set; }
        public decimal Precio { get; set; }

        public int Stock { get; set; }

        public bool EstaActivo { get; set; } = true;

        public string? ImagenUrl { get; set; }

        public string? ImagenPublicId { get; set; }

        public int CategoriaId { get; set; }

        public Categoria Categoria { get; set; } = null!;

        public DateTime FechaCreacion { get; set; }

        public DateTime? FechaActualizacion { get; set; }
    }
}
