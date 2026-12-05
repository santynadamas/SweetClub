
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using TheProduct.Data.Identity;
using TheProduct.Data.Models;

namespace TheProduct.Data.Data
{
    public class TheProductDbContext : IdentityDbContext<ApplicationUser>
    {
        public TheProductDbContext(
            DbContextOptions<TheProductDbContext> options)
            : base(options)
        {
        }

        public DbSet<Producto> Productos { get; set; }

        public DbSet<Categoria> Categorias { get; set; }

        public DbSet<Carrito> Carritos { get; set; }

        public DbSet<DetalleCarrito> DetallesCarrito { get; set; }

        public DbSet<Pedido> Pedidos { get; set; }

        public DbSet<DetallePedido> DetallesPedido { get; set; }

        public DbSet<DireccionEntrega> DireccionesEntrega { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Relación Categoria - Producto
            modelBuilder.Entity<Producto>()
                .HasOne(p => p.Categoria)
                .WithMany(c => c.Productos)
                .HasForeignKey(p => p.CategoriaId)
                .OnDelete(DeleteBehavior.Restrict);

            // Precisión del precio
            modelBuilder.Entity<Producto>()
                .Property(p => p.Precio)
                .HasPrecision(12, 2);

            // Relación Carrito - DetallesCarrito
            modelBuilder.Entity<Carrito>()
                .HasMany(c => c.Detalles)
                .WithOne(d => d.Carrito)
                .HasForeignKey(d => d.CarritoId)
                .OnDelete(DeleteBehavior.Cascade);

            // Relación Producto - DetallesCarrito
            modelBuilder.Entity<DetalleCarrito>()
                .HasOne(d => d.Producto)
                .WithMany()
                .HasForeignKey(d => d.ProductoId)
                .OnDelete(DeleteBehavior.Restrict);

            // Un carrito por cliente
            modelBuilder.Entity<Carrito>()
                .HasIndex(c => c.ClienteId)
                .IsUnique();

            // Un producto no puede repetirse en el mismo carrito
            modelBuilder.Entity<DetalleCarrito>()
                .HasIndex(d => new { d.CarritoId, d.ProductoId })
                .IsUnique();

            // Cantidad obligatoria
            modelBuilder.Entity<DetalleCarrito>()
                .Property(d => d.Cantidad)
                .IsRequired();

            // Relación Cliente - Carrito
            modelBuilder.Entity<Carrito>()
                .HasOne<ApplicationUser>()
                .WithMany()
                .HasForeignKey(c => c.ClienteId)
                .OnDelete(DeleteBehavior.Cascade);

            // Relación Cliente - Pedido
            modelBuilder.Entity<Pedido>()
                .HasOne<ApplicationUser>()
                .WithMany()
                .HasForeignKey(p => p.ClienteId)
                .OnDelete(DeleteBehavior.Restrict);

            // Relación Cliente - Direcciones de entrega
            modelBuilder.Entity<DireccionEntrega>()
                .HasOne<ApplicationUser>()
                .WithMany(u => u.Direcciones)
                .HasForeignKey(d => d.ClienteId)
                .OnDelete(DeleteBehavior.Cascade);

            // Un cliente solo puede tener una dirección principal
            modelBuilder.Entity<DireccionEntrega>()
                .HasIndex(d => d.ClienteId)
                .IsUnique()
                .HasFilter("\"EsPrincipal\" = TRUE");

            // Relación Pedido - DetallesPedido
            modelBuilder.Entity<Pedido>()
                .HasMany(p => p.Detalles)
                .WithOne(d => d.Pedido)
                .HasForeignKey(d => d.PedidoId)
                .OnDelete(DeleteBehavior.Cascade);

            // Relación DetallePedido - Producto
            modelBuilder.Entity<DetallePedido>()
                .HasOne<Producto>()
                .WithMany()
                .HasForeignKey(d => d.ProductoId)
                .OnDelete(DeleteBehavior.Restrict);

            // Precisión de los importes del pedido
            modelBuilder.Entity<Pedido>()
                .Property(p => p.Total)
                .HasPrecision(12, 2);

            modelBuilder.Entity<DetallePedido>()
                .Property(d => d.PrecioUnitario)
                .HasPrecision(12, 2);

            modelBuilder.Entity<DetallePedido>()
                .Property(d => d.Subtotal)
                .HasPrecision(12, 2);
        }
    }
}


