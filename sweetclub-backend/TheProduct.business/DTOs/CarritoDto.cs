namespace TheProduct.business.DTOs
{
    public class CarritoDto
    {
        public int Id { get; set; }

        public List<DetalleCarritoDto> Detalles { get; set; }
            = new List<DetalleCarritoDto>();

        public decimal Total { get; set; }
    }
}