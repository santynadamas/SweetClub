using TheProduct.business.DTOs;

namespace TheProduct.business.Interfaces
{
    public interface ICarritoService
    {
        CarritoDto ObtenerCarrito(string clienteId);

        bool AgregarProducto(
            string clienteId,
            AgregarProductoCarritoDto productoDto);

        bool ActualizarCantidad(
            string clienteId,
            int productoId,
            int cantidad);

        bool EliminarProducto(
            string clienteId,
            int productoId);

        bool VaciarCarrito(string clienteId);
    }
}