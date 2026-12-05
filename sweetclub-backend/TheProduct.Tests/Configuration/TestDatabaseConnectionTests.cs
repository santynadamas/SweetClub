
using Microsoft.EntityFrameworkCore;
using TheProduct.Tests.Configuration;

namespace TheProduct.Tests.Configuration
{
    public class TestDatabaseConnectionTests
    {
        [Fact]
        public void PuedeAplicarMigracionesALaBaseDeDatosDePruebas()
        {
            using var context = TestDatabase.CrearContexto();

            context.Database.Migrate();

            Assert.True(
                context.Database.CanConnect(),
                "No fue posible conectarse a TheProducts_Test después de aplicar las migraciones.");
        }
    }
}
