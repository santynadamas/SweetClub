
using Microsoft.EntityFrameworkCore;
using TheProduct.business.DTOs;
using TheProduct.business.Interfaces;
using TheProduct.Data.Data;
using TheProduct.Data.Interfaces;
using TheProduct.Data.Models;

namespace TheProduct.business.Services
{
    public class DireccionEntregaService : IDireccionEntregaService
    {
        private readonly IDireccionEntregaRepository _repository;
        private readonly TheProductDbContext _context;

        public DireccionEntregaService(
            IDireccionEntregaRepository repository,
            TheProductDbContext context)
        {
            _repository = repository;
            _context = context;
        }

        public List<DireccionEntregaDto> ObtenerPorCliente(string clienteId)
        {
            return _repository.ObtenerPorCliente(clienteId)
                .Select(ConvertirADto)
                .ToList();
        }

        public DireccionEntregaDto? ObtenerPorId(int id, string clienteId)
        {
            var direccion = _repository.ObtenerPorId(id, clienteId);

            return direccion == null ? null : ConvertirADto(direccion);
        }

        public DireccionEntregaDto Crear(
            string clienteId,
            CreateDireccionEntregaDto direccionDto)
        {
            using var transaccion = _context.Database.BeginTransaction();

            try
            {
                _repository.BloquearOperacionesCliente(clienteId);

                var direccion = new DireccionEntrega
                {
                    ClienteId = clienteId,
                    NombreDestinatario = direccionDto.NombreDestinatario,
                    Pais = direccionDto.Pais,
                    Departamento = direccionDto.Departamento,
                    Ciudad = direccionDto.Ciudad,
                    Barrio = direccionDto.Barrio,
                    Calle = direccionDto.Calle,
                    NumeroCasa = direccionDto.NumeroCasa,
                    Referencia = direccionDto.Referencia,
                    Telefono = direccionDto.Telefono,
                    EsPrincipal = direccionDto.EsPrincipal
                };

                if (direccion.EsPrincipal)
                {
                    QuitarDireccionPrincipal(clienteId);
                }

                _repository.Agregar(direccion);

                transaccion.Commit();

                return ConvertirADto(direccion);
            }
            catch
            {
                transaccion.Rollback();
                throw;
            }
        }

        public bool Actualizar(
            int id,
            string clienteId,
            CreateDireccionEntregaDto direccionDto)
        {
            using var transaccion = _context.Database.BeginTransaction();

            try
            {
                _repository.BloquearOperacionesCliente(clienteId);

                var direccion = _repository.ObtenerPorId(id, clienteId);

                if (direccion == null)
                {
                    transaccion.Commit();
                    return false;
                }

                if (direccionDto.EsPrincipal)
                {
                    QuitarDireccionPrincipal(clienteId);
                }

                direccion.NombreDestinatario = direccionDto.NombreDestinatario;
                direccion.Pais = direccionDto.Pais;
                direccion.Departamento = direccionDto.Departamento;
                direccion.Ciudad = direccionDto.Ciudad;
                direccion.Barrio = direccionDto.Barrio;
                direccion.Calle = direccionDto.Calle;
                direccion.NumeroCasa = direccionDto.NumeroCasa;
                direccion.Referencia = direccionDto.Referencia;
                direccion.Telefono = direccionDto.Telefono;
                direccion.EsPrincipal = direccionDto.EsPrincipal;

                _repository.Actualizar(direccion);

                transaccion.Commit();

                return true;
            }
            catch
            {
                transaccion.Rollback();
                throw;
            }
        }

        public bool Eliminar(int id, string clienteId)
        {
            using var transaccion = _context.Database.BeginTransaction();

            try
            {
                _repository.BloquearOperacionesCliente(clienteId);

                var direccion = _repository.ObtenerPorId(id, clienteId);

                if (direccion == null)
                {
                    transaccion.Commit();
                    return false;
                }

                bool eraPrincipal = direccion.EsPrincipal;

                _repository.Eliminar(direccion);

                if (eraPrincipal)
                {
                    var nuevaPrincipal = _repository
                        .ObtenerPorCliente(clienteId)
                        .FirstOrDefault();

                    if (nuevaPrincipal != null)
                    {
                        nuevaPrincipal.EsPrincipal = true;
                        _repository.Actualizar(nuevaPrincipal);
                    }
                }

                transaccion.Commit();

                return true;
            }
            catch
            {
                transaccion.Rollback();
                throw;
            }
        }

        public bool EstablecerComoPrincipal(int id, string clienteId)
        {
            using var transaccion = _context.Database.BeginTransaction();

            try
            {
                _repository.BloquearOperacionesCliente(clienteId);

                var direccion = _repository.ObtenerPorId(id, clienteId);

                if (direccion == null)
                {
                    transaccion.Commit();
                    return false;
                }

                QuitarDireccionPrincipal(clienteId);

                direccion.EsPrincipal = true;

                _repository.Actualizar(direccion);

                transaccion.Commit();

                return true;
            }
            catch
            {
                transaccion.Rollback();
                throw;
            }
        }

        private void QuitarDireccionPrincipal(string clienteId)
        {
            var direcciones = _repository.ObtenerPorCliente(clienteId);

            foreach (var direccion in direcciones.Where(d => d.EsPrincipal))
            {
                direccion.EsPrincipal = false;
                _repository.Actualizar(direccion);
            }
        }

        private static DireccionEntregaDto ConvertirADto(
            DireccionEntrega direccion)
        {
            return new DireccionEntregaDto
            {
                Id = direccion.Id,
                NombreDestinatario = direccion.NombreDestinatario,
                Pais = direccion.Pais,
                Departamento = direccion.Departamento,
                Ciudad = direccion.Ciudad,
                Barrio = direccion.Barrio,
                Calle = direccion.Calle,
                NumeroCasa = direccion.NumeroCasa,
                Referencia = direccion.Referencia,
                Telefono = direccion.Telefono,
                EsPrincipal = direccion.EsPrincipal
            };
        }
    }
}
