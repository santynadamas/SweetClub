namespace TheProduct.business.Interfaces
{
    public interface IImagenService
    {
        Task<(string ImagenUrl, string ImagenPublicId)> SubirImagenAsync(
            Stream archivo,
            string nombreArchivo);

        Task EliminarImagenAsync(string imagenPublicId);
    }
}