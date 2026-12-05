
using Microsoft.EntityFrameworkCore;
using TheProduct.business.DTOs;
using TheProduct.business.Services;
using TheProduct.Data.Identity;
using TheProduct.Data.Models;
using TheProduct.Data.Repositories;
using TheProduct.Tests.Configuration;

namespace TheProduct.Tests.Services
{
    public class CarritoConcurrencyTests
    {
        [Fact]
        public async Task AgregarProductoSimultaneamenteConConfirmarCompraConservaLasCantidades()
        {
            string clienteId = Guid.NewGuid().ToString();

            int categoriaId = 0;
            int productoId = 0;

            try
            {
                using (var context = TestDatabase.CrearContexto())
                {
                    var cliente = new ApplicationUser
                    {
                        Id = clienteId,
                        UserName = $"test_{clienteId}",
                        NormalizedUserName = $"TEST_{clienteId}",
                        NombreCompleto = "Cliente de pruebas"
                    };

                    context.Users.Add(cliente);
                    await context.SaveChangesAsync();

                    var categoria = new Categoria
                    {
                        Nombre = $"Categoria_{clienteId}"
                    };

                    context.Categorias.Add(categoria);
                    await context.SaveChangesAsync();

                    categoriaId = categoria.Id;

                    var producto = new Producto
                    {
                        Nombre = $"Producto_{clienteId}",
                        Descripcion = "Producto para pruebas de concurrencia",
                        Precio = 100m,
                        Stock = 10,
                        EstaActivo = true,
                        CategoriaId = categoriaId,
                        FechaCreacion = DateTime.UtcNow
                    };

                    context.Productos.Add(producto);
                    await context.SaveChangesAsync();

                    productoId = producto.Id;

                    var carrito = new Carrito
                    {
                        ClienteId = clienteId,
                        FechaCreacion = DateTime.UtcNow,
                        Detalles = new List<DetalleCarrito>
                        {
                            new DetalleCarrito
                            {
                                ProductoId = productoId,
                                Cantidad = 1
                            }
                        }
                    };

                    context.Carritos.Add(carrito);

                    var direccion = new DireccionEntrega
                    {
                        ClienteId = clienteId,
                        NombreDestinatario = "Cliente de pruebas",
                        Pais = "Paraguay",
                        Departamento = "Itapúa",
                        Ciudad = "Encarnación",
                        Barrio = "Centro",
                        Calle = "Calle de prueba",
                        NumeroCasa = "123",
                        Telefono = "0981123456",
                        EsPrincipal = true
                    };

                    context.DireccionesEntrega.Add(direccion);

                    await context.SaveChangesAsync();
                }

                int direccionId;

                using (var context = TestDatabase.CrearContexto())
                {
                    direccionId = await context.DireccionesEntrega
                        .Where(d => d.ClienteId == clienteId)
                        .Select(d => d.Id)
                        .SingleAsync();
                }

                var inicio = new TaskCompletionSource<bool>(
                    TaskCreationOptions.RunContinuationsAsynchronously);

                Task<bool> tareaAgregar = Task.Run(async () =>
                {
                    await inicio.Task;

                    using var context = TestDatabase.CrearContexto();

                    var carritoRepository =
                        new CarritoRepository(context);

                    var productoRepository =
                        new ProductoRepository(context);

                    var service = new CarritoService(
                        context,
                        carritoRepository,
                        productoRepository);

                    return service.AgregarProducto(
                        clienteId,
                        new AgregarProductoCarritoDto
                        {
                            ProductoId = productoId,
                            Cantidad = 2
                        });
                });

                Task tareaCompra = Task.Run(async () =>
                {
                    await inicio.Task;

                    using var context = TestDatabase.CrearContexto();

                    var carritoRepository =
                        new CarritoRepository(context);

                    var pedidoRepository =
                        new PedidoRepository(context);

                    var productoRepository =
                        new ProductoRepository(context);

                    var direccionRepository =
                        new DireccionEntregaRepository(context);

                    var service = new PedidoService(
                        context,
                        pedidoRepository,
                        carritoRepository,
                        productoRepository,
                        direccionRepository);

                    service.ConfirmarCompra(
                        clienteId,
                        direccionId);
                });

                inicio.SetResult(true);

                await Task.WhenAll(tareaAgregar, tareaCompra);

                Assert.True(await tareaAgregar);

                using var consulta = TestDatabase.CrearContexto();

                var pedidos = await consulta.Pedidos
                    .Include(p => p.Detalles)
                    .Where(p => p.ClienteId == clienteId)
                    .ToListAsync();

                var carritoFinal = await consulta.Carritos
                    .Include(c => c.Detalles)
                    .SingleAsync(c => c.ClienteId == clienteId);

                var productoFinal = await consulta.Productos
                    .SingleAsync(p => p.Id == productoId);

                var pedido = Assert.Single(pedidos);

                int cantidadComprada = pedido.Detalles
                    .Where(d => d.ProductoId == productoId)
                    .Sum(d => d.Cantidad);

                int cantidadEnCarrito = carritoFinal.Detalles
                    .Where(d => d.ProductoId == productoId)
                    .Sum(d => d.Cantidad);

                Assert.Contains(cantidadComprada, new[] { 1, 3 });

                Assert.Equal(
                    3,
                    cantidadComprada + cantidadEnCarrito);

                Assert.Equal(
                    10 - cantidadComprada,
                    productoFinal.Stock);

                Assert.Equal(
                    100m * cantidadComprada,
                    pedido.Total);
            }
            finally
            {
                EliminarDatosPrueba(
                    clienteId,
                    productoId,
                    categoriaId);
            }
        }

        [Fact]
        public async Task ActualizarCantidadSimultaneamenteConConfirmarCompraConservaLasCantidades()
        {
            string clienteId = Guid.NewGuid().ToString();

            int categoriaId = 0;
            int productoId = 0;

            try
            {
                // 1. Crear los datos iniciales.
                using (var context = TestDatabase.CrearContexto())
                {
                    var cliente = new ApplicationUser
                    {
                        Id = clienteId,
                        UserName = $"test_{clienteId}",
                        NormalizedUserName = $"TEST_{clienteId}",
                        NombreCompleto = "Cliente de pruebas"
                    };

                    context.Users.Add(cliente);
                    await context.SaveChangesAsync();

                    var categoria = new Categoria
                    {
                        Nombre = $"Categoria_{clienteId}"
                    };

                    context.Categorias.Add(categoria);
                    await context.SaveChangesAsync();

                    categoriaId = categoria.Id;

                    var producto = new Producto
                    {
                        Nombre = $"Producto_{clienteId}",
                        Descripcion = "Producto para pruebas de concurrencia",
                        Precio = 100m,
                        Stock = 10,
                        EstaActivo = true,
                        CategoriaId = categoriaId,
                        FechaCreacion = DateTime.UtcNow
                    };

                    context.Productos.Add(producto);
                    await context.SaveChangesAsync();

                    productoId = producto.Id;

                    var carrito = new Carrito
                    {
                        ClienteId = clienteId,
                        FechaCreacion = DateTime.UtcNow,
                        Detalles = new List<DetalleCarrito>
                        {
                            new DetalleCarrito
                            {
                                ProductoId = productoId,
                                Cantidad = 1
                            }
                        }
                    };

                    context.Carritos.Add(carrito);

                    var direccion = new DireccionEntrega
                    {
                        ClienteId = clienteId,
                        NombreDestinatario = "Cliente de pruebas",
                        Pais = "Paraguay",
                        Departamento = "Itapúa",
                        Ciudad = "Encarnación",
                        Barrio = "Centro",
                        Calle = "Calle de prueba",
                        NumeroCasa = "123",
                        Telefono = "0981123456",
                        EsPrincipal = true
                    };

                    context.DireccionesEntrega.Add(direccion);

                    await context.SaveChangesAsync();
                }

                int direccionId;

                using (var context = TestDatabase.CrearContexto())
                {
                    direccionId = await context.DireccionesEntrega
                        .Where(d => d.ClienteId == clienteId)
                        .Select(d => d.Id)
                        .SingleAsync();
                }

                // 2. Preparar el inicio simultáneo.
                var inicio = new TaskCompletionSource<bool>(
                    TaskCreationOptions.RunContinuationsAsynchronously);

                // 3. Actualizar la cantidad a 3.
                Task<bool> tareaActualizar = Task.Run(async () =>
                {
                    await inicio.Task;

                    using var context = TestDatabase.CrearContexto();

                    var carritoRepository =
                        new CarritoRepository(context);

                    var productoRepository =
                        new ProductoRepository(context);

                    var service = new CarritoService(
                        context,
                        carritoRepository,
                        productoRepository);

                    return service.ActualizarCantidad(
                        clienteId,
                        productoId,
                        3);
                });

                // 4. Confirmar la compra simultáneamente.
                Task tareaCompra = Task.Run(async () =>
                {
                    await inicio.Task;

                    using var context = TestDatabase.CrearContexto();

                    var carritoRepository =
                        new CarritoRepository(context);

                    var pedidoRepository =
                        new PedidoRepository(context);

                    var productoRepository =
                        new ProductoRepository(context);

                    var direccionRepository =
                        new DireccionEntregaRepository(context);

                    var service = new PedidoService(
                        context,
                        pedidoRepository,
                        carritoRepository,
                        productoRepository,
                        direccionRepository);

                    service.ConfirmarCompra(
                        clienteId,
                        direccionId);
                });

                // 5. Liberar ambas operaciones.
                inicio.SetResult(true);

                await Task.WhenAll(tareaActualizar, tareaCompra);

                Assert.True(await tareaActualizar);

                // 6. Comprobar el resultado en PostgreSQL.
                using var consulta = TestDatabase.CrearContexto();

                var pedidos = await consulta.Pedidos
                    .Include(p => p.Detalles)
                    .Where(p => p.ClienteId == clienteId)
                    .ToListAsync();

                var carritoFinal = await consulta.Carritos
                    .Include(c => c.Detalles)
                    .SingleAsync(c => c.ClienteId == clienteId);

                var productoFinal = await consulta.Productos
                    .SingleAsync(p => p.Id == productoId);

                var pedido = Assert.Single(pedidos);

                int cantidadComprada = pedido.Detalles
                    .Where(d => d.ProductoId == productoId)
                    .Sum(d => d.Cantidad);

                int cantidadEnCarrito = carritoFinal.Detalles
                    .Where(d => d.ProductoId == productoId)
                    .Sum(d => d.Cantidad);

                // Solo se aceptan los dos órdenes de ejecución válidos.
                bool actualizacionPrimero =
                    cantidadComprada == 3 &&
                    cantidadEnCarrito == 0;

                bool compraPrimero =
                    cantidadComprada == 1 &&
                    cantidadEnCarrito == 3;

                Assert.True(
                    actualizacionPrimero || compraPrimero,
                    $"Resultado inesperado. Compradas: {cantidadComprada}, " +
                    $"En carrito: {cantidadEnCarrito}");

                // El stock debe coincidir con la compra.
                Assert.Equal(
                    10 - cantidadComprada,
                    productoFinal.Stock);

                // El total debe coincidir con las unidades compradas.
                Assert.Equal(
                    100m * cantidadComprada,
                    pedido.Total);
            }
            finally
            {
                // 7. Limpiar los datos temporales.
                EliminarDatosPrueba(
                    clienteId,
                    productoId,
                    categoriaId);
            }
        }

        private static void EliminarDatosPrueba(
            string clienteId,
            int productoId,
            int categoriaId)
        {
            using var context = TestDatabase.CrearContexto();

            var pedidos = context.Pedidos
                .Where(p => p.ClienteId == clienteId)
                .ToList();

            context.Pedidos.RemoveRange(pedidos);

            var carritos = context.Carritos
                .Where(c => c.ClienteId == clienteId)
                .ToList();

            context.Carritos.RemoveRange(carritos);

            var direcciones = context.DireccionesEntrega
                .Where(d => d.ClienteId == clienteId)
                .ToList();

            context.DireccionesEntrega.RemoveRange(direcciones);

            context.SaveChanges();

            var cliente = context.Users
                .FirstOrDefault(u => u.Id == clienteId);

            if (cliente != null)
            {
                context.Users.Remove(cliente);
                context.SaveChanges();
            }

            if (productoId != 0)
            {
                var producto = context.Productos
                    .FirstOrDefault(p => p.Id == productoId);

                if (producto != null)
                {
                    context.Productos.Remove(producto);
                    context.SaveChanges();
                }
            }

            if (categoriaId != 0)
            {
                var categoria = context.Categorias
                    .FirstOrDefault(c => c.Id == categoriaId);

                if (categoria != null)
                {
                    context.Categorias.Remove(categoria);
                    context.SaveChanges();
                }
            }
        }
    }
}
