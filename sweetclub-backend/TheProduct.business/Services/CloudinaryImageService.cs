
using CloudinaryDotNet;
using CloudinaryDotNet.Actions;
using TheProduct.business.Configuration;
using TheProduct.business.Interfaces;
using System.Net;

namespace TheProduct.business.Services
{
    public class CloudinaryImageService : IImagenService
    {
        private readonly Cloudinary _cloudinary;

        public CloudinaryImageService(CloudinarySettings settings)
        {
            var account = new Account(
                settings.CloudName,
                settings.ApiKey,
                settings.ApiSecret
            );

            _cloudinary = new Cloudinary(account);
        }

        public async Task<(string ImagenUrl, string ImagenPublicId)> SubirImagenAsync(
            Stream archivo,
            string nombreArchivo)
        {
            var parametros = new ImageUploadParams
            {
                File = new FileDescription(nombreArchivo, archivo),
                Folder = "theproduct/productos"
            };

            var resultado = await _cloudinary.UploadAsync(parametros);

            if (resultado.Error != null)
            {
                throw new InvalidOperationException(
                    $"Error al subir la imagen: {resultado.Error.Message}"
                );
            }

            if (resultado.StatusCode != HttpStatusCode.OK ||
                string.IsNullOrWhiteSpace(resultado.PublicId) ||
                resultado.SecureUrl == null)
            {
                throw new InvalidOperationException(
                    "Cloudinary no confirmó correctamente la subida de la imagen."
                );
            }

            return (
                resultado.SecureUrl.ToString(),
                resultado.PublicId
            );
        }

        public async Task EliminarImagenAsync(string imagenPublicId)
        {
            if (string.IsNullOrWhiteSpace(imagenPublicId))
                return;

            var parametros = new DeletionParams(imagenPublicId);

            var resultado = await _cloudinary.DestroyAsync(parametros);

            if (resultado.Error != null)
            {
                throw new InvalidOperationException(
                    $"Error al eliminar la imagen: {resultado.Error.Message}"
                );
            }

            if (resultado.Result != "ok" &&
                resultado.Result != "not found")
            {
                throw new InvalidOperationException(
                    "Cloudinary no confirmó la eliminación de la imagen. " +
                    $"Resultado recibido: {resultado.Result ?? "sin resultado"}."
                );
            }
        }
    }
}
