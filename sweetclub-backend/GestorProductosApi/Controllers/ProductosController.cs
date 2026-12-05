
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using TheProduct.business.DTOs;
using TheProduct.business.Interfaces;
using TheProduct.presentation.DTOs;
using System.Text;

namespace TheProduct.presentation.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductosController : ControllerBase
    {
        private const long TamanoMaximoImagen = 10 * 1024 * 1024;

        private readonly IProductoService _service;

        public ProductosController(IProductoService service)
        {
            _service = service;
        }

        // Consulta pública: todos los productos
        [AllowAnonymous]
        [HttpGet]
        public IActionResult ObtenerTodos()
        {
            return Ok(_service.ObtenerTodos());
        }

        // Consulta pública: producto por ID
        [AllowAnonymous]
        [HttpGet("{id}")]
        public IActionResult ObtenerPorId(int id)
        {
            var producto = _service.ObtenerPorId(id);

            if (producto == null)
                return NotFound("Producto no encontrado");

            return Ok(producto);
        }

        // Solo Admin puede crear productos
        [Authorize(Roles = "Admin")]
        [HttpPost]
        [Consumes("multipart/form-data")]
        [RequestSizeLimit(11 * 1024 * 1024)]
        [RequestFormLimits(MultipartBodyLengthLimit = 11 * 1024 * 1024)]
        public async Task<IActionResult> Crear(
            [FromForm] CrearProductoFormDto formulario)
        {
            var productoDto = new CreateProductoDto
            {
                Nombre = formulario.Nombre,
                Descripcion = formulario.Descripcion,
                Precio = formulario.Precio,
                Stock = formulario.Stock,
                CategoriaId = formulario.CategoriaId
            };

            if (formulario.Imagen != null)
            {
                if (!await EsImagenValidaAsync(formulario.Imagen))
                {
                    return BadRequest(
                        "La imagen no es válida. " +
                        "Formatos permitidos: JPG, JPEG, PNG y WEBP. " +
                        "Tamaño máximo: 10 MB."
                    );
                }

                using var stream = formulario.Imagen.OpenReadStream();

                var producto = await _service.CrearAsync(
                    productoDto,
                    stream,
                    formulario.Imagen.FileName
                );

                return CreatedAtAction(
                    nameof(ObtenerPorId),
                    new { id = producto.Id },
                    producto
                );
            }

            var productoSinImagen = await _service.CrearAsync(
                productoDto,
                null,
                null
            );

            return CreatedAtAction(
                nameof(ObtenerPorId),
                new { id = productoSinImagen.Id },
                productoSinImagen
            );
        }

        // Solo Admin puede actualizar productos
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public IActionResult Actualizar(
            int id,
            CreateProductoDto productoDto)
        {
            var actualizado = _service.Actualizar(id, productoDto);

            if (!actualizado)
                return NotFound("Producto no encontrado");

            return NoContent();
        }

        // Solo Admin puede reemplazar la imagen
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}/imagen")]
        [Consumes("multipart/form-data")]
        [RequestSizeLimit(11 * 1024 * 1024)]
        [RequestFormLimits(MultipartBodyLengthLimit = 11 * 1024 * 1024)]
        public async Task<IActionResult> ActualizarImagen(
            int id,
            [FromForm] ActualizarImagenFormDto formulario)
        {
            var imagen = formulario.Imagen;

            if (imagen == null ||
                !await EsImagenValidaAsync(imagen))
            {
                return BadRequest(
                    "La imagen no es válida. " +
                    "Formatos permitidos: JPG, JPEG, PNG y WEBP. " +
                    "Tamaño máximo: 10 MB."
                );
            }

            using var stream = imagen.OpenReadStream();

            var actualizado = await _service.ActualizarImagenAsync(
                id,
                stream,
                imagen.FileName
            );

            if (!actualizado)
                return NotFound("Producto no encontrado");

            return NoContent();
        }

        // Solo Admin puede eliminar productos
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Eliminar(int id)
        {
            var eliminado = await _service.EliminarAsync(id);

            if (!eliminado)
                return NotFound("Producto no encontrado");

            return NoContent();
        }

        // Validación del tamaño, extensión y contenido real
        private static async Task<bool> EsImagenValidaAsync(
            IFormFile imagen)
        {
            if (imagen.Length <= 0 ||
                imagen.Length > TamanoMaximoImagen)
            {
                return false;
            }

            var extension = Path.GetExtension(imagen.FileName)
                .ToLowerInvariant();

            if (extension != ".jpg" &&
                extension != ".jpeg" &&
                extension != ".png" &&
                extension != ".webp")
            {
                return false;
            }

            byte[] bytes = new byte[12];

            using var stream = imagen.OpenReadStream();

            int bytesLeidos = await stream.ReadAsync(
                bytes.AsMemory(0, bytes.Length)
            );

            bool esJpeg =
                bytesLeidos >= 3 &&
                bytes[0] == 0xFF &&
                bytes[1] == 0xD8 &&
                bytes[2] == 0xFF;

            bool esPng =
                bytesLeidos >= 8 &&
                bytes[0] == 0x89 &&
                bytes[1] == 0x50 &&
                bytes[2] == 0x4E &&
                bytes[3] == 0x47 &&
                bytes[4] == 0x0D &&
                bytes[5] == 0x0A &&
                bytes[6] == 0x1A &&
                bytes[7] == 0x0A;

            bool esWebp =
                bytesLeidos >= 12 &&
                Encoding.ASCII.GetString(bytes, 0, 4) == "RIFF" &&
                Encoding.ASCII.GetString(bytes, 8, 4) == "WEBP";

            if (extension == ".jpg" || extension == ".jpeg")
                return esJpeg;

            if (extension == ".png")
                return esPng;

            if (extension == ".webp")
                return esWebp;

            return false;
        }
    }
}
