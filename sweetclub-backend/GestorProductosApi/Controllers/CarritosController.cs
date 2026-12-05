
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using TheProduct.business.DTOs;
using TheProduct.business.Interfaces;

namespace TheProduct.presentation.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Customer")]
    public class CarritosController : ControllerBase
    {
        private readonly ICarritoService _service;

        public CarritosController(ICarritoService service)
        {
            _service = service;
        }

        // Obtener el carrito del cliente autenticado
        [HttpGet]
        public IActionResult ObtenerCarrito()
        {
            var clienteId = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            var carrito = _service.ObtenerCarrito(clienteId!);

            return Ok(carrito);
        }

        // Agregar un producto al carrito
        [HttpPost("productos")]
        public IActionResult AgregarProducto(
            AgregarProductoCarritoDto productoDto)
        {
            var clienteId = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            var resultado = _service.AgregarProducto(
                clienteId!,
                productoDto);

            if (!resultado)
                return BadRequest(
                    "No se pudo agregar el producto al carrito.");

            return Ok("Producto agregado al carrito.");
        }

        // Actualizar la cantidad de un producto
        [HttpPut("productos/{productoId}")]
        public IActionResult ActualizarCantidad(
            int productoId,
            int cantidad)
        {
            var clienteId = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            var resultado = _service.ActualizarCantidad(
                clienteId!,
                productoId,
                cantidad);

            if (!resultado)
                return BadRequest(
                    "No se pudo actualizar la cantidad.");

            return NoContent();
        }

        // Eliminar un producto del carrito
        [HttpDelete("productos/{productoId}")]
        public IActionResult EliminarProducto(int productoId)
        {
            var clienteId = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            var resultado = _service.EliminarProducto(
                clienteId!,
                productoId);

            if (!resultado)
                return NotFound(
                    "El producto no se encuentra en el carrito.");

            return NoContent();
        }

        // Vaciar el carrito
        [HttpDelete]
        public IActionResult VaciarCarrito()
        {
            var clienteId = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            var resultado = _service.VaciarCarrito(clienteId!);

            if (!resultado)
                return NotFound("No se encontró el carrito.");

            return NoContent();
        }
    }
}
