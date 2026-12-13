
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi;
using System.Text;
using TheProduct.business.Configuration;
using TheProduct.business.Interfaces;
using TheProduct.business.Services;
using TheProduct.Data.Data;
using TheProduct.Data.Identity;
using TheProduct.Data.Interfaces;
using TheProduct.Data.Repositories;

var builder = WebApplication.CreateBuilder(args);

// Configuración de CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("NextJs", policy =>
    {
        policy
            .WithOrigins(
                "http://localhost:3000",
                "https://sweet-club-rmzn.vercel.app"
                "https://sweet-club-rmzn-git-main-santiagorojass018-2635s-projects.vercel.app/"
                "https://sweet-club-rmzn-jhzypg79f-santiagorojass018-2635s-projects.vercel.app/"
            )
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

// Conexión con PostgreSQL
builder.Services.AddDbContext<TheProductDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("PostgresConnection")));

// Configuración de JWT
builder.Services.Configure<JwtSettings>(
    builder.Configuration.GetSection("Jwt"));

var cloudinarySettings = builder.Configuration
    .GetSection("Cloudinary")
    .Get<CloudinarySettings>()
    ?? throw new InvalidOperationException(
        "No se encontró la configuración de Cloudinary."
    );

builder.Services.AddSingleton(cloudinarySettings);

var jwtSettings = builder.Configuration
    .GetSection("Jwt")
    .Get<JwtSettings>()!;

var key = Encoding.UTF8.GetBytes(jwtSettings.SecretKey);

// ASP.NET Core Identity
builder.Services.AddIdentity<ApplicationUser, IdentityRole>()
    .AddEntityFrameworkStores<TheProductDbContext>()
    .AddDefaultTokenProviders();

// Autenticación JWT
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme =
        JwtBearerDefaults.AuthenticationScheme;

    options.DefaultChallengeScheme =
        JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,

        ValidIssuer = jwtSettings.Issuer,
        ValidAudience = jwtSettings.Audience,

        IssuerSigningKey = new SymmetricSecurityKey(key),

        ClockSkew = TimeSpan.Zero
    };
});

// Servicios de presentación
builder.Services.AddControllers();

// Inyección de dependencias
builder.Services.AddScoped<IProductoRepository, ProductoRepository>();
builder.Services.AddScoped<IProductoService, ProductoService>();

builder.Services.AddScoped<IImagenService, CloudinaryImageService>();

builder.Services.AddScoped<ICategoriaRepository, CategoriaRepository>();
builder.Services.AddScoped<ICategoriaService, CategoriaService>();

builder.Services.AddScoped<ICarritoRepository, CarritoRepository>();
builder.Services.AddScoped<ICarritoService, CarritoService>();

builder.Services.AddScoped<IPedidoRepository, PedidoRepository>();
builder.Services.AddScoped<IPedidoService, PedidoService>();

builder.Services.AddScoped<IDireccionEntregaRepository, DireccionEntregaRepository>();
builder.Services.AddScoped<IDireccionEntregaService, DireccionEntregaService>();

builder.Services.AddScoped<IJwtService, JwtService>();
builder.Services.AddScoped<IAuthService, AuthService>();

builder.Services.AddScoped<RoleInitializer>();

// Configuración de Swagger
builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen(options =>
{
    // Definición de autenticación JWT
    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Autenticación mediante token JWT"
    });

    // Requisito de seguridad
    options.AddSecurityRequirement(document =>
        new OpenApiSecurityRequirement
        {
            [new OpenApiSecuritySchemeReference("Bearer", document)] = []
        });
});

var app = builder.Build();

// Inicialización de roles
using (var scope = app.Services.CreateScope())
{
    var roleInitializer = scope.ServiceProvider
        .GetRequiredService<RoleInitializer>();

    await roleInitializer.InitializeAsync();
}

// Configuración de Swagger
app.UseSwagger();
app.UseSwaggerUI();

// Configuración HTTPS
if (!app.Environment.IsDevelopment())
{
    app.UseHttpsRedirection();
}

app.UseCors("NextJs");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
