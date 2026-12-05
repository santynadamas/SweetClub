using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TheProduct.Data.Migrations
{
    /// <inheritdoc />
    public partial class AgregarDireccionEntregaAPedido : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "BarrioEntrega",
                table: "Pedidos",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "CalleEntrega",
                table: "Pedidos",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "CiudadEntrega",
                table: "Pedidos",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "DepartamentoEntrega",
                table: "Pedidos",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "NombreDestinatario",
                table: "Pedidos",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "NumeroCasaEntrega",
                table: "Pedidos",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "PaisEntrega",
                table: "Pedidos",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "ReferenciaEntrega",
                table: "Pedidos",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "TelefonoEntrega",
                table: "Pedidos",
                type: "text",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "BarrioEntrega",
                table: "Pedidos");

            migrationBuilder.DropColumn(
                name: "CalleEntrega",
                table: "Pedidos");

            migrationBuilder.DropColumn(
                name: "CiudadEntrega",
                table: "Pedidos");

            migrationBuilder.DropColumn(
                name: "DepartamentoEntrega",
                table: "Pedidos");

            migrationBuilder.DropColumn(
                name: "NombreDestinatario",
                table: "Pedidos");

            migrationBuilder.DropColumn(
                name: "NumeroCasaEntrega",
                table: "Pedidos");

            migrationBuilder.DropColumn(
                name: "PaisEntrega",
                table: "Pedidos");

            migrationBuilder.DropColumn(
                name: "ReferenciaEntrega",
                table: "Pedidos");

            migrationBuilder.DropColumn(
                name: "TelefonoEntrega",
                table: "Pedidos");
        }
    }
}
