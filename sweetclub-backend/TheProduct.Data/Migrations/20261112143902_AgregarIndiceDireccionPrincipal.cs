using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TheProduct.Data.Migrations
{
    /// <inheritdoc />
    public partial class AgregarIndiceDireccionPrincipal : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_DireccionesEntrega_ClienteId",
                table: "DireccionesEntrega");

            migrationBuilder.CreateIndex(
                name: "IX_DireccionesEntrega_ClienteId",
                table: "DireccionesEntrega",
                column: "ClienteId",
                unique: true,
                filter: "\"EsPrincipal\" = TRUE");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_DireccionesEntrega_ClienteId",
                table: "DireccionesEntrega");

            migrationBuilder.CreateIndex(
                name: "IX_DireccionesEntrega_ClienteId",
                table: "DireccionesEntrega",
                column: "ClienteId");
        }
    }
}
