
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using TheProduct.business.DTOs;
using TheProduct.business.Interfaces;

namespace TheProduct.presentation.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PedidosController : ControllerBase
    {
        private readonly IPedidoService _service;

        public PedidosController(IPedidoService service)
        {
            _service = service;
        }

        // Confirmar compra desde el carrito
        [HttpPost("confirmar")]
        [Authorize(Roles = "Customer")]
        public IActionResult ConfirmarCompra(
            ConfirmarCompraDto confirmacionDto)
        {
            var clienteId = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            try
            {
                var pedido = _service.ConfirmarCompra(
                    clienteId!,
                    confirmacionDto.DireccionEntregaId);

                return CreatedAtAction(
                    nameof(ObtenerPorId),
                    new { id = pedido.Id },
                    pedido);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // Obtener pedidos del cliente autenticado
        [HttpGet("mis-pedidos")]
        [Authorize(Roles = "Customer")]
        public IActionResult ObtenerMisPedidos()
        {
            var clienteId = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            var pedidos = _service.ObtenerPorCliente(clienteId!);

            return Ok(pedidos);
        }

        // Obtener un pedido del cliente autenticado
        [HttpGet("mis-pedidos/{id}")]
        [Authorize(Roles = "Customer")]
        public IActionResult ObtenerPorId(int id)
        {
            var clienteId = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            var pedido = _service.ObtenerPorIdCliente(
                id,
                clienteId!);

            if (pedido == null)
                return NotFound("No se encontró el pedido.");

            return Ok(pedido);
        }

        // Cancelar un pedido pendiente
        [HttpPut("{id}/cancelar")]
        [Authorize(Roles = "Customer")]
        public IActionResult CancelarPedido(int id)
        {
            var clienteId = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            var resultado = _service.CancelarPedido(
                id,
                clienteId!);

            if (!resultado)
                return BadRequest(
                    "No se pudo cancelar el pedido. Comprueba que exista y esté pendiente.");

            return Ok("Pedido cancelado correctamente.");
        }

        // Obtener todos los pedidos (administrador)
        [HttpGet]
        [Authorize(Roles = "Admin")]
        public IActionResult ObtenerTodos()
        {
            var pedidos = _service.ObtenerTodos();

            return Ok(pedidos);
        }

        // Obtener un pedido por ID (administrador)
        [HttpGet("{id}")]
        [Authorize(Roles = "Admin")]
        public IActionResult ObtenerPedidoPorId(int id)
        {
            var pedido = _service.ObtenerPorId(id);

            if (pedido == null)
                return NotFound("No se encontró el pedido.");

            return Ok(pedido);
        }

        // Actualizar estado (administrador)
        [HttpPut("{id}/estado")]
        [Authorize(Roles = "Admin")]
        public IActionResult ActualizarEstado(
            int id,
            ActualizarEstadoPedidoDto estadoDto)
        {
            var resultado = _service.ActualizarEstado(
                id,
                estadoDto);

            if (!resultado)
                return BadRequest(
                    "No se pudo actualizar el estado del pedido.");

            return Ok("Estado del pedido actualizado correctamente.");
        }
    }
}
