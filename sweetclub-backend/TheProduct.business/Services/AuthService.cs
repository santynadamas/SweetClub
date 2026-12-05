
using Microsoft.AspNetCore.Identity;
using TheProduct.business.DTOs;
using TheProduct.business.Interfaces;
using TheProduct.Data.Identity;

namespace TheProduct.business.Services
{
    public class AuthService : IAuthService
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IJwtService _jwtService;

        public AuthService(
            UserManager<ApplicationUser> userManager,
            IJwtService jwtService)
        {
            _userManager = userManager;
            _jwtService = jwtService;
        }

        public async Task<string> Registrar(RegisterDto registerDto)
        {
            var usuarioExistente = await _userManager
                .FindByEmailAsync(registerDto.Email);

            if (usuarioExistente != null)
                throw new Exception("El correo electrónico ya está registrado.");

            var usuario = new ApplicationUser
            {
                UserName = registerDto.Email,
                Email = registerDto.Email,
                NombreCompleto = registerDto.NombreCompleto,
                FechaRegistro = DateTime.UtcNow,
                EstaActivo = true
            };

            var resultado = await _userManager
                .CreateAsync(usuario, registerDto.Password);

            if (!resultado.Succeeded)
            {
                var errores = string.Join(
                    ", ",
                    resultado.Errors.Select(e => e.Description));

                throw new Exception(errores);
            }

            await _userManager.AddToRoleAsync(usuario, "Customer");

            var roles = await _userManager.GetRolesAsync(usuario);

            return _jwtService.GenerarToken(
                usuario.Id,
                usuario.Email!,
                roles);
        }

        public async Task<string?> IniciarSesion(LoginDto loginDto)
        {
            var usuario = await _userManager
                .FindByEmailAsync(loginDto.Email);

            if (usuario == null || !usuario.EstaActivo)
                return null;

            var passwordCorrecta = await _userManager
                .CheckPasswordAsync(usuario, loginDto.Password);

            if (!passwordCorrecta)
                return null;

            var roles = await _userManager.GetRolesAsync(usuario);

            return _jwtService.GenerarToken(
                usuario.Id,
                usuario.Email!,
                roles);
        }

        public async Task<string?> ObtenerNombreCompleto(string usuarioId)
        {
            var usuario = await _userManager
                .FindByIdAsync(usuarioId);

            return usuario?.NombreCompleto;
        }

        public async Task<bool> CambiarContrasena(
            string usuarioId,
            CambiarContrasenaDto cambiarContrasenaDto)
        {
            var usuario = await _userManager
                .FindByIdAsync(usuarioId);

            if (usuario == null || !usuario.EstaActivo)
                return false;

            var resultado = await _userManager.ChangePasswordAsync(
                usuario,
                cambiarContrasenaDto.ContrasenaActual,
                cambiarContrasenaDto.ContrasenaNueva
            );

            if (!resultado.Succeeded)
            {
                var errores = string.Join(
                    ", ",
                    resultado.Errors.Select(e => e.Description));

                throw new Exception(errores);
            }

            return true;
        }
    }
}
