
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using TheProduct.business.DTOs;
using TheProduct.business.Interfaces;

namespace TheProduct.presentation.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Registrar(
            RegisterDto registerDto)
        {
            try
            {
                var token = await _authService.Registrar(registerDto);

                return Ok(new
                {
                    mensaje = "Usuario registrado correctamente",
                    token
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    mensaje = ex.Message
                });
            }
        }

        [HttpPost("login")]
        public async Task<IActionResult> IniciarSesion(
            LoginDto loginDto)
        {
            var token = await _authService.IniciarSesion(loginDto);

            if (token == null)
            {
                return Unauthorized(new
                {
                    mensaje = "Correo o contraseña incorrectos"
                });
            }

            return Ok(new
            {
                mensaje = "Inicio de sesión correcto",
                token
            });
        }

        [Authorize]
        [HttpGet("me")]
        public async Task<IActionResult> ObtenerSesion()
        {
            var usuarioId = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            var email = User.FindFirstValue(
                ClaimTypes.Email);

            var roles = User.FindAll(ClaimTypes.Role)
                .Select(claim => claim.Value)
                .ToList();

            if (string.IsNullOrEmpty(usuarioId))
            {
                return Unauthorized(new
                {
                    mensaje = "No se pudo identificar al usuario."
                });
            }

            var nombreCompleto = await _authService
                .ObtenerNombreCompleto(usuarioId);

            return Ok(new
            {
                usuarioId,
                email,
                nombreCompleto,
                roles
            });
        }

        [Authorize]
        [HttpPut("cambiar-contrasena")]
        public async Task<IActionResult> CambiarContrasena(
            CambiarContrasenaDto cambiarContrasenaDto)
        {
            var usuarioId = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            if (string.IsNullOrEmpty(usuarioId))
            {
                return Unauthorized(new
                {
                    mensaje = "No se pudo identificar al usuario."
                });
            }

            try
            {
                await _authService.CambiarContrasena(
                    usuarioId,
                    cambiarContrasenaDto);

                return Ok(new
                {
                    mensaje = "La contraseña se cambió correctamente."
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    mensaje = ex.Message
                });
            }
        }
    }
}
