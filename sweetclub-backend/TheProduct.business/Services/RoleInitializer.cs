
using Microsoft.AspNetCore.Identity;

namespace TheProduct.business.Services
{
    public class RoleInitializer
    {
        private readonly RoleManager<IdentityRole> _roleManager;

        public RoleInitializer(RoleManager<IdentityRole> roleManager)
        {
            _roleManager = roleManager;
        }

        public async Task InitializeAsync()
        {
            string[] roles = { "Admin", "Customer" };

            foreach (var role in roles)
            {
                bool existe = await _roleManager.RoleExistsAsync(role);

                if (!existe)
                {
                    await _roleManager.CreateAsync(new IdentityRole(role));
                }
            }
        }
    }
}
