
namespace TheProduct.business.DTOs
{
    public class DireccionEntregaDto
    {
        public int Id { get; set; }

        public string NombreDestinatario { get; set; } = string.Empty;

        public string Pais { get; set; } = string.Empty;

        public string Departamento { get; set; } = string.Empty;

        public string Ciudad { get; set; } = string.Empty;

        public string Barrio { get; set; } = string.Empty;

        public string Calle { get; set; } = string.Empty;

        public string NumeroCasa { get; set; } = string.Empty;

        public string? Referencia { get; set; }

        public string Telefono { get; set; } = string.Empty;

        public bool EsPrincipal { get; set; }
    }
}
