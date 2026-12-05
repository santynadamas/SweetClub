
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using TheProduct.business.DTOs;
using TheProduct.business.Interfaces;

namespace TheProduct.presentation.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class DireccionesEntregaController : ControllerBase
    {
        private readonly IDireccionEntregaService _service;

        public DireccionesEntregaController(
            IDireccionEntregaService service)
        {
            _service = service;
        }

        private string ObtenerClienteId()
        {
            return User.FindFirstValue(ClaimTypes.NameIdentifier)
                ?? throw new UnauthorizedAccessException(
                    "No se pudo identificar al usuario.");
        }

        [HttpGet]
        public IActionResult ObtenerMisDirecciones()
        {
            var clienteId = ObtenerClienteId();

            var direcciones = _service.ObtenerPorCliente(clienteId);

            return Ok(direcciones);
        }

        [HttpGet("{id}")]
        public IActionResult ObtenerPorId(int id)
        {
            var clienteId = ObtenerClienteId();

            var direccion = _service.ObtenerPorId(id, clienteId);

            if (direccion == null)
                return NotFound(new
                {
                    mensaje = "La dirección no existe."
                });

            return Ok(direccion);
        }

        [HttpPost]
        public IActionResult Crear(
            [FromBody] CreateDireccionEntregaDto direccionDto)
        {
            var clienteId = ObtenerClienteId();

            var direccion = _service.Crear(clienteId, direccionDto);

            return CreatedAtAction(
                nameof(ObtenerPorId),
                new { id = direccion.Id },
                direccion);
        }

        [HttpPut("{id}")]
        public IActionResult Actualizar(
            int id,
            [FromBody] CreateDireccionEntregaDto direccionDto)
        {
            var clienteId = ObtenerClienteId();

            var actualizado = _service.Actualizar(
                id,
                clienteId,
                direccionDto);

            if (!actualizado)
                return NotFound(new
                {
                    mensaje = "La dirección no existe."
                });

            return NoContent();
        }

        [HttpDelete("{id}")]
        public IActionResult Eliminar(int id)
        {
            var clienteId = ObtenerClienteId();

            var eliminado = _service.Eliminar(id, clienteId);

            if (!eliminado)
                return NotFound(new
                {
                    mensaje = "La dirección no existe."
                });

            return NoContent();
        }

        [HttpPut("{id}/principal")]
        public IActionResult EstablecerComoPrincipal(int id)
        {
            var clienteId = ObtenerClienteId();

            var actualizado = _service.EstablecerComoPrincipal(
                id,
                clienteId);

            if (!actualizado)
                return NotFound(new
                {
                    mensaje = "La dirección no existe."
                });

            return NoContent();
        }
    }
}
