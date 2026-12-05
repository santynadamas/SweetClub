
using TheProduct.business.DTOs;

namespace TheProduct.business.Interfaces
{
    public interface IAuthService
    {
        Task<string> Registrar(RegisterDto registerDto);

        Task<string?> IniciarSesion(LoginDto loginDto);

        Task<string?> ObtenerNombreCompleto(string usuarioId);

        Task<bool> CambiarContrasena(
            string usuarioId,
            CambiarContrasenaDto cambiarContrasenaDto
        );
    }
}
