
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using TheProduct.business.DTOs;
using TheProduct.business.Interfaces;

namespace TheProduct.presentation.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriasController : ControllerBase
    {
        private readonly ICategoriaService _service;

        public CategoriasController(ICategoriaService service)
        {
            _service = service;
        }

        // Consulta pública: todas las categorías
        [AllowAnonymous]
        [HttpGet]
        public ActionResult<List<CategoriaDto>> ObtenerTodos()
        {
            return Ok(_service.ObtenerTodos());
        }

        // Consulta pública: categoría por ID
        [AllowAnonymous]
        [HttpGet("{id}")]
        public ActionResult<CategoriaDto> ObtenerPorId(int id)
        {
            var categoria = _service.ObtenerPorId(id);

            if (categoria == null)
                return NotFound("Categoría no encontrada.");

            return Ok(categoria);
        }

        // Solo Admin puede crear categorías
        [Authorize(Roles = "Admin")]
        [HttpPost]
        public ActionResult<CategoriaDto> Crear(CreateCategoriaDto categoriaDto)
        {
            var categoria = _service.Crear(categoriaDto);

            return CreatedAtAction(
                nameof(ObtenerPorId),
                new { id = categoria.Id },
                categoria);
        }

        // Solo Admin puede actualizar categorías
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public IActionResult Actualizar(int id, CreateCategoriaDto categoriaDto)
        {
            bool actualizado = _service.Actualizar(id, categoriaDto);

            if (!actualizado)
                return NotFound("Categoría no encontrada.");

            return NoContent();
        }

        // Solo Admin puede eliminar categorías
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public IActionResult Eliminar(int id)
        {
            bool eliminado = _service.Eliminar(id);

            if (!eliminado)
                return BadRequest(
                    "No se pudo eliminar la categoría. Puede que no exista o tenga productos asociados.");

            return NoContent();
        }
    }
}
