
using Microsoft.Extensions.Logging;
using TheProduct.business.DTOs;
using TheProduct.business.Interfaces;
using TheProduct.Data.Interfaces;
using TheProduct.Data.Models;

namespace TheProduct.business.Services
{
    public class ProductoService : IProductoService
    {
        private readonly IProductoRepository _repository;
        private readonly ICategoriaRepository _categoriaRepository;
        private readonly IImagenService _imagenService;
        private readonly ILogger<ProductoService> _logger;

        public ProductoService(
            IProductoRepository repository,
            ICategoriaRepository categoriaRepository,
            IImagenService imagenService,
            ILogger<ProductoService> logger)
        {
            _repository = repository;
            _categoriaRepository = categoriaRepository;
            _imagenService = imagenService;
            _logger = logger;
        }

        public List<ProductoDto> ObtenerTodos()
        {
            return _repository.ObtenerTodos()
                .Where(p => p.EstaActivo)
                .Select(p => new ProductoDto
                {
                    Id = p.Id,
                    Nombre = p.Nombre,
                    Descripcion = p.Descripcion,
                    Precio = p.Precio,
                    Stock = p.Stock,
                    CategoriaId = p.CategoriaId,
                    Categoria = p.Categoria?.Nombre ?? "Sin categoría",
                    ImagenUrl = p.ImagenUrl,
                    ImagenPublicId = p.ImagenPublicId,
                    EstaActivo = p.EstaActivo,
                    FechaCreacion = p.FechaCreacion,
                    FechaActualizacion = p.FechaActualizacion
                })
                .ToList();
        }

        public ProductoDto? ObtenerPorId(int id)
        {
            var producto = _repository.ObtenerPorId(id);

            if (producto == null || !producto.EstaActivo)
                return null;

            return new ProductoDto
            {
                Id = producto.Id,
                Nombre = producto.Nombre,
                Descripcion = producto.Descripcion,
                Precio = producto.Precio,
                Stock = producto.Stock,
                CategoriaId = producto.CategoriaId,
                Categoria = producto.Categoria?.Nombre ?? "Sin categoría",
                ImagenUrl = producto.ImagenUrl,
                ImagenPublicId = producto.ImagenPublicId,
                EstaActivo = producto.EstaActivo,
                FechaCreacion = producto.FechaCreacion,
                FechaActualizacion = producto.FechaActualizacion
            };
        }

        public ProductoDto Crear(CreateProductoDto productoDto)
        {
            var categoria = _categoriaRepository
                .ObtenerPorId(productoDto.CategoriaId);

            if (categoria == null)
                throw new ArgumentException("La categoría indicada no existe.");

            var producto = new Producto
            {
                Nombre = productoDto.Nombre,
                Descripcion = productoDto.Descripcion,
                Precio = productoDto.Precio,
                Stock = productoDto.Stock,
                CategoriaId = categoria.Id,
                Categoria = categoria,
                EstaActivo = true,
                FechaCreacion = DateTime.UtcNow
            };

            _repository.Agregar(producto);

            return new ProductoDto
            {
                Id = producto.Id,
                Nombre = producto.Nombre,
                Descripcion = producto.Descripcion,
                Precio = producto.Precio,
                Stock = producto.Stock,
                CategoriaId = producto.CategoriaId,
                Categoria = categoria.Nombre,
                ImagenUrl = producto.ImagenUrl,
                ImagenPublicId = producto.ImagenPublicId,
                EstaActivo = producto.EstaActivo,
                FechaCreacion = producto.FechaCreacion,
                FechaActualizacion = producto.FechaActualizacion
            };
        }

        public async Task<ProductoDto> CrearAsync(
            CreateProductoDto productoDto,
            Stream? imagen,
            string? nombreArchivo)
        {
            var categoria = _categoriaRepository
                .ObtenerPorId(productoDto.CategoriaId);

            if (categoria == null)
                throw new ArgumentException("La categoría indicada no existe.");

            string? imagenUrl = null;
            string? imagenPublicId = null;

            if (imagen != null)
            {
                var resultado = await _imagenService.SubirImagenAsync(
                    imagen,
                    nombreArchivo ?? "imagen"
                );

                imagenUrl = resultado.ImagenUrl;
                imagenPublicId = resultado.ImagenPublicId;
            }

            var producto = new Producto
            {
                Nombre = productoDto.Nombre,
                Descripcion = productoDto.Descripcion,
                Precio = productoDto.Precio,
                Stock = productoDto.Stock,
                CategoriaId = categoria.Id,
                Categoria = categoria,
                EstaActivo = true,
                FechaCreacion = DateTime.UtcNow,
                ImagenUrl = imagenUrl,
                ImagenPublicId = imagenPublicId
            };

            try
            {
                _repository.Agregar(producto);
            }
            catch
            {
                if (!string.IsNullOrWhiteSpace(imagenPublicId))
                {
                    try
                    {
                        await _imagenService.EliminarImagenAsync(
                            imagenPublicId
                        );
                    }
                    catch (Exception ex)
                    {
                        _logger.LogError(
                            ex,
                            "No se pudo eliminar de Cloudinary la imagen {ImagenPublicId} después de fallar la creación del producto.",
                            imagenPublicId
                        );
                    }
                }

                throw;
            }

            return new ProductoDto
            {
                Id = producto.Id,
                Nombre = producto.Nombre,
                Descripcion = producto.Descripcion,
                Precio = producto.Precio,
                Stock = producto.Stock,
                CategoriaId = producto.CategoriaId,
                Categoria = categoria.Nombre,
                ImagenUrl = producto.ImagenUrl,
                ImagenPublicId = producto.ImagenPublicId,
                EstaActivo = producto.EstaActivo,
                FechaCreacion = producto.FechaCreacion,
                FechaActualizacion = producto.FechaActualizacion
            };
        }

        public bool Actualizar(int id, CreateProductoDto productoDto)
        {
            var producto = _repository.ObtenerPorId(id);

            if (producto == null || !producto.EstaActivo)
                return false;

            var categoria = _categoriaRepository
                .ObtenerPorId(productoDto.CategoriaId);

            if (categoria == null)
                return false;

            producto.Nombre = productoDto.Nombre;
            producto.Descripcion = productoDto.Descripcion;
            producto.Precio = productoDto.Precio;
            producto.Stock = productoDto.Stock;
            producto.CategoriaId = categoria.Id;
            producto.Categoria = categoria;
            producto.FechaActualizacion = DateTime.UtcNow;

            _repository.Actualizar(producto);

            return true;
        }

        public async Task<bool> ActualizarImagenAsync(
            int id,
            Stream imagen,
            string nombreArchivo)
        {
            var producto = _repository.ObtenerPorId(id);

            if (producto == null || !producto.EstaActivo)
                return false;

            var imagenAnteriorPublicId = producto.ImagenPublicId;

            var nuevaImagen = await _imagenService.SubirImagenAsync(
                imagen,
                nombreArchivo
            );

            producto.ImagenUrl = nuevaImagen.ImagenUrl;
            producto.ImagenPublicId = nuevaImagen.ImagenPublicId;
            producto.FechaActualizacion = DateTime.UtcNow;

            try
            {
                _repository.Actualizar(producto);
            }
            catch
            {
                try
                {
                    await _imagenService.EliminarImagenAsync(
                        nuevaImagen.ImagenPublicId
                    );
                }
                catch (Exception ex)
                {
                    _logger.LogError(
                        ex,
                        "No se pudo eliminar de Cloudinary la nueva imagen {ImagenPublicId} después de fallar la actualización del producto {ProductoId}.",
                        nuevaImagen.ImagenPublicId,
                        id
                    );
                }

                throw;
            }

            if (!string.IsNullOrWhiteSpace(imagenAnteriorPublicId))
            {
                try
                {
                    await _imagenService.EliminarImagenAsync(
                        imagenAnteriorPublicId
                    );
                }
                catch (Exception ex)
                {
                    _logger.LogError(
                        ex,
                        "La imagen anterior {ImagenPublicId} del producto {ProductoId} no pudo eliminarse de Cloudinary.",
                        imagenAnteriorPublicId,
                        id
                    );
                }
            }

            return true;
        }

        public bool Eliminar(int id)
        {
            var producto = _repository.ObtenerPorId(id);

            if (producto == null)
                return false;

            producto.EstaActivo = false;
            producto.FechaActualizacion = DateTime.UtcNow;

            _repository.Actualizar(producto);

            return true;
        }

        public async Task<bool> EliminarAsync(int id)
        {
            var producto = _repository.ObtenerPorId(id);

            if (producto == null)
                return false;

            producto.EstaActivo = false;
            producto.FechaActualizacion = DateTime.UtcNow;

            _repository.Actualizar(producto);

            return true;
        }
    }
}
