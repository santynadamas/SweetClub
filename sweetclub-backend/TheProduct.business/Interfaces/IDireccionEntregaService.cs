
using TheProduct.business.DTOs;

namespace TheProduct.business.Interfaces
{
    public interface IDireccionEntregaService
    {
        List<DireccionEntregaDto> ObtenerPorCliente(string clienteId);

        DireccionEntregaDto? ObtenerPorId(int id, string clienteId);

        DireccionEntregaDto Crear(string clienteId, CreateDireccionEntregaDto direccionDto);

        bool Actualizar(int id, string clienteId, CreateDireccionEntregaDto direccionDto);

        bool Eliminar(int id, string clienteId);

        bool EstablecerComoPrincipal(int id, string clienteId);
    }
}
