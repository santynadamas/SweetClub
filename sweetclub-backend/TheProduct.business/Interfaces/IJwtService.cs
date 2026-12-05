namespace TheProduct.business.Interfaces
{
    public interface IJwtService
    {
        string GenerarToken(
            string usuarioId,
            string email,
            IList<string> roles);
    }
}