
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using System.Data.Common;
using TheProduct.Data.Data;

namespace TheProduct.Tests.Configuration
{
    public static class TestDatabase
    {
        private const string NombreBaseDatos = "TheProducts_Test";

        private static readonly Lazy<string> _connectionString = new(() =>
        {
            IConfiguration configuration = new ConfigurationBuilder()
                .AddUserSecrets(typeof(TestDatabase).Assembly)
                .Build();

            string? connectionString = configuration
                .GetConnectionString("PostgresConnection");

            if (string.IsNullOrWhiteSpace(connectionString))
            {
                throw new InvalidOperationException(
                    "No se encontró la cadena de conexión en User Secrets.");
            }

            var builder = new DbConnectionStringBuilder
            {
                ConnectionString = connectionString
            };

            if (!builder.TryGetValue("Database", out object? database))
            {
                throw new InvalidOperationException(
                    "La cadena de conexión no especifica una base de datos.");
            }

            if (!string.Equals(
                Convert.ToString(database),
                NombreBaseDatos,
                StringComparison.OrdinalIgnoreCase))
            {
                throw new InvalidOperationException(
                    $"Las pruebas solo pueden ejecutarse en {NombreBaseDatos}.");
            }

            return connectionString;
        });

        public static TheProductDbContext CrearContexto()
        {
            var options = new DbContextOptionsBuilder<TheProductDbContext>()
                .UseNpgsql(_connectionString.Value)
                .Options;

            return new TheProductDbContext(options);
        }
    }
}
