
using Microsoft.EntityFrameworkCore;
using TheProduct.business.DTOs;
using TheProduct.business.Services;
using TheProduct.Data.Identity;
using TheProduct.Data.Models;
using TheProduct.Data.Repositories;
using TheProduct.Tests.Configuration;

namespace TheProduct.Tests.Services
{
    public class DireccionEntregaConcurrencyTests
    {
        // PRUEBA 1: Dos creaciones simultáneas.
        [Fact]
        public async Task DosCreacionesSimultaneasSoloDejanUnaDireccionPrincipal()
        {
            string clienteId = Guid.NewGuid().ToString();

            CrearCliente(clienteId);

            try
            {
                var inicio = new TaskCompletionSource<bool>(
                    TaskCreationOptions.RunContinuationsAsynchronously);

                Task tarea1 = Task.Run(async () =>
                {
                    await inicio.Task;

                    using var context = TestDatabase.CrearContexto();
                    var repository = new DireccionEntregaRepository(context);
                    var service = new DireccionEntregaService(repository, context);

                    return service.Crear(
                        clienteId,
                        CrearDireccion("Destinatario 1", true));
                });

                Task tarea2 = Task.Run(async () =>
                {
                    await inicio.Task;

                    using var context = TestDatabase.CrearContexto();
                    var repository = new DireccionEntregaRepository(context);
                    var service = new DireccionEntregaService(repository, context);

                    return service.Crear(
                        clienteId,
                        CrearDireccion("Destinatario 2", true));
                });

                inicio.SetResult(true);

                await Task.WhenAll(tarea1, tarea2);

                using var consulta = TestDatabase.CrearContexto();

                var direcciones = await consulta.DireccionesEntrega
                    .Where(d => d.ClienteId == clienteId)
                    .ToListAsync();

                Assert.Equal(2, direcciones.Count);
                Assert.Equal(1, direcciones.Count(d => d.EsPrincipal));
            }
            finally
            {
                EliminarCliente(clienteId);
            }
        }

        // PRUEBA 2: Dos actualizaciones simultáneas.
        [Fact]
        public async Task DosActualizacionesSimultaneasSoloDejanUnaDireccionPrincipal()
        {
            string clienteId = Guid.NewGuid().ToString();

            int direccion1Id;
            int direccion2Id;

            CrearCliente(clienteId);

            try
            {
                using (var context = TestDatabase.CrearContexto())
                {
                    var direccion1 = CrearEntidadDireccion(
                        clienteId, "Dirección 1");

                    var direccion2 = CrearEntidadDireccion(
                        clienteId, "Dirección 2");

                    context.DireccionesEntrega.AddRange(direccion1, direccion2);

                    await context.SaveChangesAsync();

                    direccion1Id = direccion1.Id;
                    direccion2Id = direccion2.Id;
                }

                var inicio = new TaskCompletionSource<bool>(
                    TaskCreationOptions.RunContinuationsAsynchronously);

                Task<bool> tarea1 = Task.Run(async () =>
                {
                    await inicio.Task;

                    using var context = TestDatabase.CrearContexto();
                    var repository = new DireccionEntregaRepository(context);
                    var service = new DireccionEntregaService(repository, context);

                    return service.EstablecerComoPrincipal(
                        direccion1Id, clienteId);
                });

                Task<bool> tarea2 = Task.Run(async () =>
                {
                    await inicio.Task;

                    using var context = TestDatabase.CrearContexto();
                    var repository = new DireccionEntregaRepository(context);
                    var service = new DireccionEntregaService(repository, context);

                    return service.EstablecerComoPrincipal(
                        direccion2Id, clienteId);
                });

                inicio.SetResult(true);

                bool[] resultados = await Task.WhenAll(tarea1, tarea2);

                Assert.All(resultados, resultado => Assert.True(resultado));

                using var consulta = TestDatabase.CrearContexto();

                var direcciones = await consulta.DireccionesEntrega
                    .Where(d => d.ClienteId == clienteId)
                    .ToListAsync();

                Assert.Equal(2, direcciones.Count);
                Assert.Equal(1, direcciones.Count(d => d.EsPrincipal));
            }
            finally
            {
                EliminarCliente(clienteId);
            }
        }

        // PRUEBA 3: Eliminar la principal y establecer otra simultáneamente.
        [Fact]
        public async Task EliminarPrincipalYEstablecerOtraSimultaneamenteDejaUnaSolaPrincipal()
        {
            string clienteId = Guid.NewGuid().ToString();

            int direccionPrincipalId;
            int direccionSecundariaId;

            CrearCliente(clienteId);

            try
            {
                using (var context = TestDatabase.CrearContexto())
                {
                    var direccionPrincipal = CrearEntidadDireccion(
                        clienteId, "Dirección principal");

                    direccionPrincipal.EsPrincipal = true;

                    var direccionSecundaria = CrearEntidadDireccion(
                        clienteId, "Dirección secundaria");

                    context.DireccionesEntrega.AddRange(
                        direccionPrincipal,
                        direccionSecundaria);

                    await context.SaveChangesAsync();

                    direccionPrincipalId = direccionPrincipal.Id;
                    direccionSecundariaId = direccionSecundaria.Id;
                }

                var inicio = new TaskCompletionSource<bool>(
                    TaskCreationOptions.RunContinuationsAsynchronously);

                Task<bool> tareaEliminar = Task.Run(async () =>
                {
                    await inicio.Task;

                    using var context = TestDatabase.CrearContexto();
                    var repository = new DireccionEntregaRepository(context);
                    var service = new DireccionEntregaService(repository, context);

                    return service.Eliminar(
                        direccionPrincipalId, clienteId);
                });

                Task<bool> tareaEstablecer = Task.Run(async () =>
                {
                    await inicio.Task;

                    using var context = TestDatabase.CrearContexto();
                    var repository = new DireccionEntregaRepository(context);
                    var service = new DireccionEntregaService(repository, context);

                    return service.EstablecerComoPrincipal(
                        direccionSecundariaId, clienteId);
                });

                inicio.SetResult(true);

                bool[] resultados = await Task.WhenAll(
                    tareaEliminar, tareaEstablecer);

                Assert.All(resultados, resultado => Assert.True(resultado));

                using var consulta = TestDatabase.CrearContexto();

                var direcciones = await consulta.DireccionesEntrega
                    .Where(d => d.ClienteId == clienteId)
                    .ToListAsync();

                Assert.Single(direcciones);

                Assert.Equal(
                    direccionSecundariaId,
                    direcciones[0].Id);

                Assert.True(direcciones[0].EsPrincipal);
            }
            finally
            {
                EliminarCliente(clienteId);
            }
        }

        // CREAR CLIENTE TEMPORAL.
        private static void CrearCliente(string clienteId)
        {
            using var context = TestDatabase.CrearContexto();

            context.Users.Add(new ApplicationUser
            {
                Id = clienteId,
                UserName = $"test_{clienteId}",
                NormalizedUserName = $"TEST_{clienteId}",
                NombreCompleto = "Cliente de pruebas"
            });

            context.SaveChanges();
        }

        // ELIMINAR CLIENTE Y SUS DIRECCIONES.
        private static void EliminarCliente(string clienteId)
        {
            using var context = TestDatabase.CrearContexto();

            var cliente = context.Users
                .FirstOrDefault(u => u.Id == clienteId);

            if (cliente != null)
            {
                context.Users.Remove(cliente);
                context.SaveChanges();
            }
        }

        // CREAR DTO PARA EL SERVICIO.
        private static CreateDireccionEntregaDto CrearDireccion(
            string destinatario,
            bool esPrincipal)
        {
            return new CreateDireccionEntregaDto
            {
                NombreDestinatario = destinatario,
                Pais = "Paraguay",
                Departamento = "Itapúa",
                Ciudad = "Encarnación",
                Barrio = "Centro",
                Calle = "Calle de prueba",
                NumeroCasa = "123",
                Referencia = "Dirección de prueba automatizada",
                Telefono = "0981123456",
                EsPrincipal = esPrincipal
            };
        }

        // CREAR ENTIDAD PARA LAS PRUEBAS.
        private static DireccionEntrega CrearEntidadDireccion(
            string clienteId,
            string destinatario)
        {
            return new DireccionEntrega
            {
                ClienteId = clienteId,
                NombreDestinatario = destinatario,
                Pais = "Paraguay",
                Departamento = "Itapúa",
                Ciudad = "Encarnación",
                Barrio = "Centro",
                Calle = "Calle de prueba",
                NumeroCasa = "123",
                Telefono = "0981123456",
                EsPrincipal = false
            };
        }
    }
}
