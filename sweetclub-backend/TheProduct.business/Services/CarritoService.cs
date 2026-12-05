
using Microsoft.EntityFrameworkCore;
using TheProduct.business.DTOs;
using TheProduct.business.Interfaces;
using TheProduct.Data.Data;
using TheProduct.Data.Interfaces;
using TheProduct.Data.Models;

namespace TheProduct.business.Services
{
    public class CarritoService : ICarritoService
    {
        private readonly TheProductDbContext _context;
        private readonly ICarritoRepository _carritoRepository;
        private readonly IProductoRepository _productoRepository;

        public CarritoService(
            TheProductDbContext context,
            ICarritoRepository carritoRepository,
            IProductoRepository productoRepository)
        {
            _context = context;
            _carritoRepository = carritoRepository;
            _productoRepository = productoRepository;
        }

        public CarritoDto ObtenerCarrito(string clienteId)
        {
            using var transaction = _context.Database.BeginTransaction();

            try
            {
                _carritoRepository.BloquearOperacionesCliente(clienteId);

                var carrito = ObtenerOCrearCarrito(clienteId);

                transaction.Commit();

                return ConvertirADto(carrito);
            }
            catch
            {
                transaction.Rollback();
                throw;
            }
        }

        public bool AgregarProducto(
            string clienteId,
            AgregarProductoCarritoDto productoDto)
        {
            if (productoDto.Cantidad <= 0)
                return false;

            using var transaction = _context.Database.BeginTransaction();

            try
            {
                _carritoRepository.BloquearOperacionesCliente(clienteId);

                var producto = _productoRepository
                    .ObtenerPorId(productoDto.ProductoId);

                if (producto == null || !producto.EstaActivo)
                    return false;

                var carrito = ObtenerOCrearCarrito(clienteId);

                var detalle = carrito.Detalles
                    .FirstOrDefault(d => d.ProductoId == producto.Id);

                if (detalle != null)
                {
                    detalle.Cantidad += productoDto.Cantidad;
                }
                else
                {
                    carrito.Detalles.Add(new DetalleCarrito
                    {
                        ProductoId = producto.Id,
                        Producto = producto,
                        Cantidad = productoDto.Cantidad
                    });
                }

                carrito.FechaActualizacion = DateTime.UtcNow;

                _carritoRepository.Actualizar(carrito);

                transaction.Commit();

                return true;
            }
            catch
            {
                transaction.Rollback();
                throw;
            }
        }

        public bool ActualizarCantidad(
            string clienteId,
            int productoId,
            int cantidad)
        {
            if (cantidad <= 0)
                return false;

            using var transaction = _context.Database.BeginTransaction();

            try
            {
                _carritoRepository.BloquearOperacionesCliente(clienteId);

                var carrito = _carritoRepository
                    .ObtenerPorClienteConBloqueo(clienteId);

                if (carrito == null)
                    return false;

                var detalle = carrito.Detalles
                    .FirstOrDefault(d => d.ProductoId == productoId);

                if (detalle == null)
                    return false;

                detalle.Cantidad = cantidad;
                carrito.FechaActualizacion = DateTime.UtcNow;

                _carritoRepository.Actualizar(carrito);

                transaction.Commit();

                return true;
            }
            catch
            {
                transaction.Rollback();
                throw;
            }
        }

        public bool EliminarProducto(
            string clienteId,
            int productoId)
        {
            using var transaction = _context.Database.BeginTransaction();

            try
            {
                _carritoRepository.BloquearOperacionesCliente(clienteId);

                var carrito = _carritoRepository
                    .ObtenerPorClienteConBloqueo(clienteId);

                if (carrito == null)
                    return false;

                var detalle = carrito.Detalles
                    .FirstOrDefault(d => d.ProductoId == productoId);

                if (detalle == null)
                    return false;

                carrito.Detalles.Remove(detalle);
                carrito.FechaActualizacion = DateTime.UtcNow;

                _carritoRepository.Actualizar(carrito);

                transaction.Commit();

                return true;
            }
            catch
            {
                transaction.Rollback();
                throw;
            }
        }

        public bool VaciarCarrito(string clienteId)
        {
            using var transaction = _context.Database.BeginTransaction();

            try
            {
                _carritoRepository.BloquearOperacionesCliente(clienteId);

                var carrito = _carritoRepository
                    .ObtenerPorClienteConBloqueo(clienteId);

                if (carrito == null)
                    return false;

                carrito.Detalles.Clear();
                carrito.FechaActualizacion = DateTime.UtcNow;

                _carritoRepository.Actualizar(carrito);

                transaction.Commit();

                return true;
            }
            catch
            {
                transaction.Rollback();
                throw;
            }
        }

        private Carrito ObtenerOCrearCarrito(string clienteId)
        {
            var carrito = _carritoRepository
                .ObtenerPorClienteConBloqueo(clienteId);

            if (carrito != null)
                return carrito;

            carrito = new Carrito
            {
                ClienteId = clienteId,
                FechaCreacion = DateTime.UtcNow
            };

            _carritoRepository.Agregar(carrito);

            return carrito;
        }

        private CarritoDto ConvertirADto(Carrito carrito)
        {
            var detallesDto = carrito.Detalles
                .Select(d => new DetalleCarritoDto
                {
                    Id = d.Id,
                    ProductoId = d.ProductoId,
                    NombreProducto = d.Producto.Nombre,
                    PrecioUnitario = d.Producto.Precio,
                    Cantidad = d.Cantidad,
                    Subtotal = d.Producto.Precio * d.Cantidad
                })
                .ToList();

            return new CarritoDto
            {
                Id = carrito.Id,
                Detalles = detallesDto,
                Total = detallesDto.Sum(d => d.Subtotal)
            };
        }
    }
}
