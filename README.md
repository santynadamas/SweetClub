# 🍰 SweetClub

### Tienda online de postres artesanales

SweetClub es una plataforma de comercio electrónico enfocada en la venta
de postres artesanales. Su objetivo es ofrecer una experiencia de compra
sencilla, intuitiva y agradable, permitiendo a los clientes explorar
productos, realizar pedidos y gestionar sus compras desde cualquier
dispositivo.

El proyecto cuenta con una interfaz moderna para los clientes y un panel
administrativo que facilita la gestión de la tienda.

------------------------------------------------------------------------

## ✨ Características principales

### 🛍️ Para clientes

-   Exploración del catálogo de postres.
-   Búsqueda de productos por nombre.
-   Filtrado por categorías.
-   Consulta de precios y disponibilidad.
-   Carrito de compras.
-   Registro e inicio de sesión.
-   Autenticación mediante JWT.
-   Gestión de direcciones de entrega.
-   Realización y consulta de pedidos.
-   Seguimiento del estado de los pedidos.
-   Perfil de usuario.

### ⚙️ Administración

-   Panel de control administrativo.
-   Gestión de productos.
-   Gestión de imágenes de productos.
-   Gestión de categorías.
-   Visualización y administración de pedidos.
-   Actualización del estado de los pedidos.
-   Control del inventario y stock.

------------------------------------------------------------------------

## 🛠️ Tecnologías utilizadas

### Frontend

-   **Next.js 16** --- Framework de React y estructura de la aplicación
    mediante App Router.
-   **React 19** --- Biblioteca para construir interfaces de usuario.
-   **TypeScript** --- Tipado estático.
-   **Tailwind CSS 4** --- Estilos y diseño responsive.
-   **shadcn/ui** --- Componentes de interfaz.
-   **Lucide React** --- Iconografía.
-   **Sonner** --- Notificaciones.
-   **next-themes** --- Gestión del tema claro y oscuro.
-   **jose** --- Trabajo con JSON Web Tokens.
-   **API Routes de Next.js** --- Rutas del frontend utilizadas para
    gestionar solicitudes y comunicarse con el backend.

### Backend

-   **C# / .NET 10** --- Plataforma y lenguaje para el desarrollo de la
    API REST.
-   **ASP.NET Core Web API** --- Construcción de endpoints HTTP.
-   **Entity Framework Core 10** --- ORM para el acceso a datos y
    gestión de migraciones.
-   **ASP.NET Core Identity** --- Gestión de usuarios y roles.
-   **JWT (JSON Web Tokens)** --- Autenticación y autorización.
-   **PostgreSQL** --- Sistema de gestión de base de datos.
-   **Npgsql** --- Proveedor de PostgreSQL para Entity Framework Core.
-   **Cloudinary** --- Almacenamiento y gestión de imágenes.
-   **Swagger / OpenAPI** --- Documentación y pruebas de los endpoints.

### Base de datos, herramientas y despliegue

-   **Neon** --- Servicio de PostgreSQL administrado en la nube.
-   **Docker** --- Contenerización del backend .NET para su despliegue.
-   **Vercel** --- Despliegue del frontend Next.js.
-   **Render** --- Despliegue del backend ASP.NET Core mediante Docker.
-   **Git y GitHub** --- Control de versiones y alojamiento del
    repositorio.
-   **Node.js y npm** --- Entorno de ejecución y administración de
    dependencias del frontend.

------------------------------------------------------------------------

## 🏗️ Arquitectura del proyecto

SweetClub utiliza una arquitectura Full Stack separada en dos
aplicaciones principales:

-   **Frontend:** desarrollado con Next.js, React y TypeScript,
    desplegado en Vercel.
-   **Backend:** desarrollado con C# y ASP.NET Core Web API,
    contenerizado con Docker y desplegado en Render.
-   **Base de datos:** PostgreSQL alojado en Neon.
-   **Almacenamiento de imágenes:** Cloudinary.
-   **Control de versiones:** Git y GitHub.

El frontend se comunica con los endpoints de la API mediante solicitudes
HTTP. El backend procesa las operaciones, aplica las reglas de negocio y
accede a PostgreSQL mediante Entity Framework Core.

### Diagrama general

``` text
                 SWEETCLUB
                     |
          +----------+----------+
          |                     |
       FRONTEND               BACKEND
       Next.js                ASP.NET Core
       TypeScript             Web API
          |                     |
          |       HTTP          |
          +-------------------->|
                                |
                       +--------+--------+
                       |                 |
                   PostgreSQL       Cloudinary
                   Base de datos    Imágenes
```

### Estructura del repositorio

``` text
SweetClub/
│
├── sweetclub-frontend/
│   └── Aplicación Next.js
│
├── sweetclub-backend/
│   ├── Dockerfile
│   ├── .dockerignore
│   └── Solución ASP.NET Core
│
└── README.md
```

------------------------------------------------------------------------

## 📂 Estructura del frontend

``` text
sweetclub-frontend/
│
├── app/
│   ├── (administracion)/
│   │   └── administracion/
│   │       ├── categorias/
│   │       ├── pedidos/
│   │       └── productos/
│   │
│   ├── (autenticacion)/
│   │   ├── iniciar-sesion/
│   │   └── registrarse/
│   │
│   ├── acerca-de/
│   ├── api/
│   │   ├── administracion/
│   │   ├── auth/
│   │   ├── carrito/
│   │   ├── categorias/
│   │   ├── direcciones-entrega/
│   │   ├── pedidos/
│   │   └── productos/
│   │
│   ├── carrito/
│   ├── direcciones/
│   ├── mis-pedidos/
│   ├── perfil/
│   ├── shop/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── administracion/
│   ├── autenticacion/
│   ├── interfaz/
│   ├── navegacion/
│   └── ui/
│
├── lib/
│   ├── api.ts
│   ├── utils.ts
│   └── verificar-jwt.ts
│
├── patches/
├── public/
├── services/
└── types/
```

------------------------------------------------------------------------

## 📂 Estructura del backend

El backend está organizado en una arquitectura de tres capas para
separar las responsabilidades:

``` text
GestorProductosApi/
│
├── GestorProductosApi/
│   ├── Controllers/
│   ├── Middleware/
│   ├── Program.cs
│   ├── appsettings.json
│   └── TheProduct.presentation.csproj
│
├── TheProduct.business/
│   ├── DTOs/
│   ├── Interfaces/
│   └── Services/
│
├── TheProduct.Data/
│   ├── Data/
│   ├── Identity/
│   ├── Models/
│   ├── Interfaces/
│   ├── Repositories/
│   └── Migrations/
│
└── TheProduct.Tests/
```

### Responsabilidades de cada capa

  -----------------------------------------------------------------------
  Capa                                Responsabilidad
  ----------------------------------- -----------------------------------
  TheProduct.presentation             Controladores, endpoints,
                                      configuración de la API y
                                      middleware.

  TheProduct.business                 Lógica de negocio, servicios,
                                      interfaces y DTOs.

  TheProduct.Data                     Modelos, Entity Framework Core,
                                      repositorios y acceso a PostgreSQL.

  TheProduct.Tests                    Proyecto destinado a pruebas
                                      automatizadas.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 🔐 Autenticación y autorización

El sistema utiliza ASP.NET Core Identity y JWT para gestionar la
autenticación y autorización de los usuarios.

### Roles disponibles

  -----------------------------------------------------------------------
  Rol                                 Permisos
  ----------------------------------- -----------------------------------
  Customer                            Explorar productos, gestionar el
                                      carrito, direcciones y pedidos
                                      propios.

  Admin                               Gestionar productos, categorías y
                                      pedidos de la tienda.
  -----------------------------------------------------------------------

Los roles `Admin` y `Customer` se crean automáticamente al iniciar la
aplicación mediante un inicializador.

Los usuarios que se registran normalmente reciben el rol `Customer`.

### Crear el primer usuario Administrador

Por seguridad, el registro público no permite que un usuario se asigne
el rol `Admin`. Para crear el primer administrador, se debe realizar una
asignación directamente en PostgreSQL.

**1. Registrar un usuario**

Primero, registrá una cuenta normalmente utilizando el endpoint:

`POST /api/Auth/register`

Por ejemplo, podés registrar el correo `admin@theproduct.com`.

**2. Asignar el rol Admin desde PostgreSQL**

Una vez registrado el usuario, abrí pgAdmin, seleccioná la base de datos
`TheProducts` y ejecutá la siguiente consulta:

``` sql
INSERT INTO "AspNetUserRoles" ("UserId", "RoleId")
SELECT u."Id", r."Id"
FROM "AspNetUsers" u
CROSS JOIN "AspNetRoles" r
WHERE u."Email" = 'admin@theproduct.com'
AND r."Name" = 'Admin'
AND NOT EXISTS (
    SELECT 1
    FROM "AspNetUserRoles" ur
    WHERE ur."UserId" = u."Id"
    AND ur."RoleId" = r."Id"
);
```

Reemplazá `admin@theproduct.com` por el correo del usuario al que
quieras asignarle el rol de administrador.

**3. Verificar el rol asignado**

Podés comprobar que el usuario tenga el rol `Admin` ejecutando:

``` sql
SELECT u."Email", r."Name" AS "Rol"
FROM "AspNetUsers" u
INNER JOIN "AspNetUserRoles" ur
    ON u."Id" = ur."UserId"
INNER JOIN "AspNetRoles" r
    ON ur."RoleId" = r."Id"
WHERE u."Email" = 'admin@theproduct.com';
```

Si todo salió correctamente, el resultado mostrará el correo del usuario
junto con el rol `Admin`.

> **Nota de seguridad:** Esta operación debe realizarla únicamente una
> persona de confianza con acceso administrativo a la base de datos. No
> se debe habilitar una opción pública en el frontend para asignar roles
> de administrador.

------------------------------------------------------------------------

## 🗄️ Base de datos

SweetClub utiliza PostgreSQL como sistema de gestión de base de datos.

Entity Framework Core se encarga de la comunicación entre la aplicación
y la base de datos mediante el contexto `TheProductDbContext`.

Entre las principales entidades se encuentran:

-   Usuarios.
-   Productos.
-   Categorías.
-   Carritos.
-   Detalles del carrito.
-   Pedidos.
-   Detalles de pedidos.
-   Direcciones de entrega.

Las modificaciones de la estructura de la base de datos se gestionan
mediante migraciones de Entity Framework Core.

------------------------------------------------------------------------

## 🖼️ Gestión de imágenes

El proyecto utiliza Cloudinary para almacenar y administrar las imágenes
de los productos.

La API permite subir imágenes y guardar las referencias correspondientes
en PostgreSQL.

Se almacena la URL de la imagen y su identificador público para
facilitar su administración.

------------------------------------------------------------------------

## ☁️ Despliegue

La aplicación está publicada utilizando servicios independientes para el
frontend, el backend y la base de datos:

  -----------------------------------------------------------------------
  Componente              Tecnología              Servicio
  ----------------------- ----------------------- -----------------------
  Frontend                Next.js                 Vercel

  Backend                 ASP.NET Core 10         Render

  Contenedor del backend  Docker                  Imagen construida desde
                                                  el Dockerfile del
                                                  repositorio

  Base de datos           PostgreSQL              Neon

  Imágenes de productos   Cloudinary              Almacenamiento en la
                                                  nube
  -----------------------------------------------------------------------

### Direcciones de producción

-   **Aplicación web:** https://sweet-club-rmzn.vercel.app/
-   **API:** https://sweetclub.onrender.com
-   **Documentación de la API:**
    https://sweetclub.onrender.com/swagger/index.html

Las credenciales y cadenas de conexión se configuran mediante variables
de entorno en los servicios de despliegue. No deben incluirse en el
repositorio.

------------------------------------------------------------------------

## 📦 Instalación y ejecución

### Requisitos previos

Antes de ejecutar el proyecto, necesitás instalar:

-   [Node.js](https://nodejs.org/)
-   [npm](https://www.npmjs.com/)
-   [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
-   [PostgreSQL](https://www.postgresql.org/)
-   [Visual Studio](https://visualstudio.microsoft.com/) (recomendado
    para trabajar con el backend).
-   Una cuenta de [Cloudinary](https://cloudinary.com/) para utilizar la
    gestión de imágenes.

### 1. Clonar el repositorio

``` bash
git clone https://github.com/santynadamas/SweetClub.git
```

### 2. Acceder al proyecto

``` bash
cd SweetClub
```

### 3. Configurar el backend

Antes de iniciar la API, es necesario configurar PostgreSQL y
Cloudinary.

**Configuración de PostgreSQL**

1.  Crear una base de datos llamada `TheProducts`.
2.  Configurar la cadena de conexión en la configuración del backend.
3.  Verificar que el usuario y la contraseña de PostgreSQL sean
    correctos.

La cadena de conexión debe utilizar el formato correspondiente a
PostgreSQL:

``` text
Host=localhost;Port=5432;Database=TheProducts;Username=TU_USUARIO;Password=TU_PASSWORD
```

**Configuración de JWT**

El backend necesita los parámetros de configuración de JWT, incluyendo:

-   Clave secreta.
-   Emisor (`Issuer`).
-   Audiencia (`Audience`).
-   Tiempo de expiración del token.

**Configuración de Cloudinary**

También es necesario configurar las credenciales de Cloudinary:

-   Cloud name.
-   API Key.
-   API Secret.

> **Importante:** Las contraseñas, claves JWT, credenciales de
> Cloudinary y cadenas de conexión privadas no deben publicarse en
> GitHub. Cada desarrollador debe configurar sus propias credenciales en
> el entorno local.

### 4. Restaurar dependencias del backend

Desde la carpeta de la solución del backend, ejecutar:

``` bash
dotnet restore
```

### 5. Aplicar las migraciones

Desde la raíz de la solución, ejecutar:

``` bash
dotnet ef database update --project TheProduct.Data --startup-project GestorProductosApi
```

Este comando crea o actualiza la estructura de la base de datos según
las migraciones existentes.

Si no tenés instalada la herramienta de Entity Framework Core, podés
instalarla con:

``` bash
dotnet tool install --global dotnet-ef
```

### 6. Iniciar el backend

Desde la carpeta raíz del repositorio, ejecutar:

``` bash
dotnet run --project GestorProductosApi
```

La API quedará disponible en la dirección indicada por la consola.

Para acceder a Swagger, agregá `/swagger` a la dirección local de la
API.

Swagger permite consultar la documentación de los endpoints y realizar
solicitudes para comprobar su funcionamiento.

### 7. Instalar dependencias del frontend

Abrir una terminal dentro de la carpeta del frontend:

``` bash
cd sweetclub-frontend
```

Instalar las dependencias:

``` bash
npm install
```

### 8. Iniciar el frontend

Ejecutar:

``` bash
npm run dev
```

Abrir en el navegador:

``` text
http://localhost:3000
```

> Para utilizar la aplicación completa, es necesario mantener
> funcionando tanto el frontend como el backend y configurar
> correctamente la dirección de conexión entre ambos.

------------------------------------------------------------------------

## 🔗 Comunicación entre frontend y backend

El frontend utiliza servicios para comunicarse con la API REST.

Entre las operaciones principales se encuentran:

-   Autenticación y registro de usuarios.
-   Consulta de productos y categorías.
-   Administración del carrito.
-   Gestión de direcciones de entrega.
-   Confirmación y consulta de pedidos.
-   Administración de productos, categorías y pedidos.

La configuración de la dirección de la API se encuentra centralizada en
el código del frontend, dentro de `lib/api.ts`.

El backend tiene configurada una política CORS para permitir la
comunicación con el frontend durante el desarrollo local en
`http://localhost:3000`.

------------------------------------------------------------------------

## 📡 Principales endpoints de la API

La API REST organiza sus operaciones mediante controladores.

  ------------------------------------------------------------------------------
  Recurso                 Endpoint                       Descripción
  ----------------------- ------------------------------ -----------------------
  Autenticación           `/api/Auth/register`           Registrar un usuario.

  Autenticación           `/api/Auth/login`              Iniciar sesión.

  Productos               `/api/Productos`               Consultar y administrar
                                                         productos.

  Productos               `/api/Productos/{id}`          Consultar, modificar o
                                                         eliminar un producto.

  Productos               `/api/Productos/{id}/imagen`   Subir o actualizar la
                                                         imagen de un producto.

  Categorías              `/api/Categorias`              Consultar y administrar
                                                         categorías.

  Carrito                 `/api/Carritos`                Consultar el carrito
                                                         del usuario.

  Carrito                 `/api/Carritos/productos`      Agregar productos al
                                                         carrito.

  Pedidos                 `/api/Pedidos/confirmar`       Confirmar una compra.

  Pedidos                 `/api/Pedidos/mis-pedidos`     Consultar los pedidos
                                                         propios.

  Direcciones             `/api/DireccionesEntrega`      Gestionar direcciones
                                                         de entrega.
  ------------------------------------------------------------------------------

Los endpoints administrativos y las operaciones protegidas requieren
autenticación y los permisos correspondientes.

Para consultar todos los métodos, parámetros y respuestas disponibles,
utilizar Swagger.

------------------------------------------------------------------------

## 📋 Estados de los pedidos

Los pedidos cuentan con un flujo de estados que permite realizar su
seguimiento:

``` text
Pendiente
    |
    v
Confirmado
    |
    v
Preparando
    |
    v
Enviado
    |
    v
Entregado
```

También se permite cancelar pedidos en los estados definidos por las
reglas de negocio.

------------------------------------------------------------------------

## 🎨 Diseño y experiencia de usuario

SweetClub utiliza una identidad visual inspirada en la repostería
artesanal, con una estética cálida, moderna y minimalista.

La interfaz está diseñada para adaptarse a diferentes tamaños de
pantalla, priorizando la navegación intuitiva y una experiencia de
compra agradable.

------------------------------------------------------------------------

## 🎯 Objetivo del proyecto

SweetClub forma parte de un proyecto de desarrollo Full Stack.

Su propósito es aplicar conocimientos de desarrollo frontend y backend,
integración con bases de datos, autenticación, autorización, gestión de
información y construcción de una aplicación web funcional.

El proyecto permite poner en práctica la comunicación entre diferentes
tecnologías y la implementación de una arquitectura cliente-servidor.

------------------------------------------------------------------------

## 👨‍💻 Integrantes

-   **Santiago Rojas**
    -   GitHub: [@santynadamas](https://github.com/santynadamas)
-   **Mariano Martínez**
    -   GitHub: [@mariano97m](https://github.com/mariano97m)

------------------------------------------------------------------------

Hecho con ❤️ para los amantes de los postres.
