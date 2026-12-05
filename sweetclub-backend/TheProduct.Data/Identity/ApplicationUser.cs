
using Microsoft.AspNetCore.Identity;
using TheProduct.Data.Models;

namespace TheProduct.Data.Identity
{
    public class ApplicationUser : IdentityUser
    {
        public string NombreCompleto { get; set; } = string.Empty;

        public DateTime FechaRegistro { get; set; } = DateTime.UtcNow;

        public bool EstaActivo { get; set; } = true;

        public ICollection<DireccionEntrega> Direcciones { get; set; }
            = new List<DireccionEntrega>();
    }
}
