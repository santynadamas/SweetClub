
namespace TheProduct.Data.Models
{
    public class DireccionEntrega
    {
        public int Id { get; set; }

        public string ClienteId { get; set; } = string.Empty;

        public string NombreDestinatario { get; set; } = string.Empty;

        public string Pais { get; set; } = "Paraguay";

        public string Departamento { get; set; } = string.Empty;

        public string Ciudad { get; set; } = string.Empty;

        public string Barrio { get; set; } = string.Empty;

        public string Calle { get; set; } = string.Empty;

        public string NumeroCasa { get; set; } = string.Empty;

        public string? Referencia { get; set; }

        public string Telefono { get; set; } = string.Empty;

        public bool EsPrincipal { get; set; }

        public DateTime FechaCreacion { get; set; } = DateTime.UtcNow;
    }
}
