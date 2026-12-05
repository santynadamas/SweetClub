
using Microsoft.EntityFrameworkCore;
using TheProduct.business.DTOs;
using TheProduct.business.Interfaces;
using TheProduct.Data.Data;
using TheProduct.Data.Interfaces;
using TheProduct.Data.Models;

namespace TheProduct.business.Services
{
    public class PedidoService : IPedidoService
    {
        private readonly TheProductDbContext _context;
        private readonly IPedidoRepository _pedidoRepository;
        private readonly ICarritoRepository _carritoRepository;
        private readonly IProductoRepository _productoRepository;
        private readonly IDireccionEntregaRepository _direccionEntregaRepository;

        // Transiciones de estados permitidas
        private readonly Dictionary<string, string[]> _transicionesPermitidas =
            new Dictionary<string, string[]>
            {
                { "Pendiente", new[] { "Confirmado", "Cancelado" } },
                { "Confirmado", new[] { "Preparando", "Cancelado" } },
                { "Preparando", new[] { "Enviado" } },
                { "Enviado", new[] { "Entregado" } }
            };

        public PedidoService(
            TheProductDbContext context,
            IPedidoRepository pedidoRepository,
            ICarritoRepository carritoRepository,
            IProductoRepository productoRepository,
            IDireccionEntregaRepository direccionEntregaRepository)
        {
            _context = context;
            _pedidoRepository = pedidoRepository;
            _carritoRepository = carritoRepository;
            _productoRepository = productoRepository;
            _direccionEntregaRepository = direccionEntregaRepository;
        }

        // Confirmar compra desde el carrito
        public PedidoDto ConfirmarCompra(
            string clienteId,
            int direccionEntregaId)
        {
            using var transaction = _context.Database.BeginTransaction();

            try
            {
                // Bloquear las operaciones del cliente
                // para evitar modificaciones simultáneas del carrito.
                _carritoRepository.BloquearOperacionesCliente(clienteId);

                // Verificar que la dirección pertenezca al cliente
                var direccion = _direccionEntregaRepository
                    .ObtenerPorId(direccionEntregaId, clienteId);

                if (direccion == null)
                {
                    throw new InvalidOperationException(
                        "La dirección de entrega no existe o no te pertenece.");
                }

                // Obtener el carrito bloqueando su fila
                var carrito = _carritoRepository
                    .ObtenerPorClienteConBloqueo(clienteId);

                if (carrito == null || !carrito.Detalles.Any())
                {
                    throw new InvalidOperationException(
                        "El carrito está vacío.");
                }

                var pedido = new Pedido
                {
                    ClienteId = clienteId,
                    FechaPedido = DateTime.UtcNow,
                    Estado = "Pendiente",

                    // Guardar una copia de la dirección
                    NombreDestinatario = direccion.NombreDestinatario,
                    PaisEntrega = direccion.Pais,
                    DepartamentoEntrega = direccion.Departamento,
                    CiudadEntrega = direccion.Ciudad,
                    BarrioEntrega = direccion.Barrio,
                    CalleEntrega = direccion.Calle,
                    NumeroCasaEntrega = direccion.NumeroCasa,
                    ReferenciaEntrega = direccion.Referencia,
                    TelefonoEntrega = direccion.Telefono
                };

                // Procesar productos ordenados por ID
                foreach (var detalle in carrito.Detalles
                    .OrderBy(d => d.ProductoId))
                {
                    var producto = detalle.Producto;

                    if (!producto.EstaActivo)
                    {
                        throw new InvalidOperationException(
                            $"El producto {producto.Nombre} no está disponible.");
                    }

                    // Descuento seguro del stock
                    bool stockDescontado =
                        _productoRepository.DescontarStockSiDisponible(
                            producto.Id,
                            detalle.Cantidad);

                    if (!stockDescontado)
                    {
                        throw new InvalidOperationException(
                            $"Stock insuficiente para {producto.Nombre}.");
                    }

                    pedido.Detalles.Add(new DetallePedido
                    {
                        ProductoId = producto.Id,
                        NombreProducto = producto.Nombre,
                        PrecioUnitario = producto.Precio,
                        Cantidad = detalle.Cantidad,
                        Subtotal = producto.Precio * detalle.Cantidad
                    });

                    pedido.Total += producto.Precio * detalle.Cantidad;
                }

                // Guardar el pedido
                _pedidoRepository.Agregar(pedido);

                // Vaciar el carrito
                carrito.Detalles.Clear();

                _carritoRepository.Actualizar(carrito);

                transaction.Commit();

                return ConvertirADto(pedido);
            }
            catch
            {
                transaction.Rollback();
                throw;
            }
        }

        // Obtener pedidos de un cliente
        public List<PedidoDto> ObtenerPorCliente(string clienteId)
        {
            return _pedidoRepository
                .ObtenerPorCliente(clienteId)
                .Select(ConvertirADto)
                .ToList();
        }

        // Obtener un pedido perteneciente al cliente
        public PedidoDto? ObtenerPorIdCliente(
            int pedidoId,
            string clienteId)
        {
            var pedido = _pedidoRepository.ObtenerPorId(pedidoId);

            if (pedido == null || pedido.ClienteId != clienteId)
                return null;

            return ConvertirADto(pedido);
        }

        // Cancelar pedido
        public bool CancelarPedido(int pedidoId, string clienteId)
        {
            using var transaction = _context.Database.BeginTransaction();

            try
            {
                var pedido = _pedidoRepository.ObtenerPorId(pedidoId);

                if (pedido == null ||
                    pedido.ClienteId != clienteId ||
                    !_transicionesPermitidas.TryGetValue(
                        pedido.Estado, out var estadosSiguientes) ||
                    !estadosSiguientes.Contains("Cancelado"))
                {
                    return false;
                }

                // Devolver unidades al stock
                foreach (var detalle in pedido.Detalles)
                {
                    var producto = _productoRepository
                        .ObtenerPorId(detalle.ProductoId);

                    if (producto != null)
                    {
                        producto.Stock += detalle.Cantidad;
                        _productoRepository.Actualizar(producto);
                    }
                }

                pedido.Estado = "Cancelado";

                _pedidoRepository.Actualizar(pedido);

                transaction.Commit();

                return true;
            }
            catch
            {
                transaction.Rollback();
                throw;
            }
        }

        // Obtener todos los pedidos (administrador)
        public List<PedidoDto> ObtenerTodos()
        {
            return _pedidoRepository
                .ObtenerTodos()
                .Select(ConvertirADto)
                .ToList();
        }

        // Obtener un pedido por ID (administrador)
        public PedidoDto? ObtenerPorId(int pedidoId)
        {
            var pedido = _pedidoRepository.ObtenerPorId(pedidoId);

            if (pedido == null)
                return null;

            return ConvertirADto(pedido);
        }

        // Actualizar estado del pedido (administrador)
        public bool ActualizarEstado(
            int pedidoId,
            ActualizarEstadoPedidoDto estadoDto)
        {
            using var transaction = _context.Database.BeginTransaction();

            try
            {
                var pedido = _pedidoRepository.ObtenerPorId(pedidoId);

                if (pedido == null)
                    return false;

                if (!_transicionesPermitidas.TryGetValue(
                        pedido.Estado,
                        out var estadosSiguientes) ||
                    !estadosSiguientes.Contains(estadoDto.Estado))
                {
                    return false;
                }

                // Devolver stock si se cancela el pedido
                if (estadoDto.Estado == "Cancelado")
                {
                    foreach (var detalle in pedido.Detalles)
                    {
                        var producto = _productoRepository
                            .ObtenerPorId(detalle.ProductoId);

                        if (producto != null)
                        {
                            producto.Stock += detalle.Cantidad;
                            _productoRepository.Actualizar(producto);
                        }
                    }
                }

                pedido.Estado = estadoDto.Estado;

                _pedidoRepository.Actualizar(pedido);

                transaction.Commit();

                return true;
            }
            catch
            {
                transaction.Rollback();
                throw;
            }
        }

        // Convertir Pedido a PedidoDto
        private PedidoDto ConvertirADto(Pedido pedido)
        {
            // Obtener las categorías actuales de los productos
            var productosIds = pedido.Detalles
                .Select(d => d.ProductoId)
                .Distinct()
                .ToList();

            var categoriasPorProducto = _context.Productos
                .AsNoTracking()
                .Where(p => productosIds.Contains(p.Id))
                .Select(p => new
                {
                    p.Id,
                    CategoriaNombre = p.Categoria.Nombre
                })
                .ToDictionary(p => p.Id, p => p.CategoriaNombre);

            return new PedidoDto
            {
                Id = pedido.Id,
                FechaPedido = pedido.FechaPedido,
                Estado = pedido.Estado,
                Total = pedido.Total,

                // Datos de la dirección guardada en el pedido
                NombreDestinatario = pedido.NombreDestinatario,
                PaisEntrega = pedido.PaisEntrega,
                DepartamentoEntrega = pedido.DepartamentoEntrega,
                CiudadEntrega = pedido.CiudadEntrega,
                BarrioEntrega = pedido.BarrioEntrega,
                CalleEntrega = pedido.CalleEntrega,
                NumeroCasaEntrega = pedido.NumeroCasaEntrega,
                ReferenciaEntrega = pedido.ReferenciaEntrega,
                TelefonoEntrega = pedido.TelefonoEntrega,

                Detalles = pedido.Detalles
                    .Select(d => new DetallePedidoDto
                    {
                        Id = d.Id,
                        ProductoId = d.ProductoId,
                        NombreProducto = d.NombreProducto,
                        CategoriaNombre = categoriasPorProducto.TryGetValue(
                            d.ProductoId,
                            out var categoriaNombre)
                            ? categoriaNombre
                            : string.Empty,
                        PrecioUnitario = d.PrecioUnitario,
                        Cantidad = d.Cantidad,
                        Subtotal = d.Subtotal
                    })
                    .ToList()
            };
        }
    }
}
