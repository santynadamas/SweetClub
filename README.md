# 🍰 SweetClub

### Tienda online de postres artesanales

SweetClub es una plataforma de comercio electrónico enfocada en la venta de postres artesanales. Su objetivo es ofrecer una experiencia de compra sencilla, intuitiva y agradable, permitiendo a los clientes explorar productos, realizar pedidos y gestionar sus compras desde cualquier dispositivo.

El proyecto cuenta con una interfaz moderna para los clientes y un panel administrativo para facilitar la gestión de la tienda.

---

## ✨ Características principales

### 🛍️ Para clientes
- Exploración del catálogo de postres.
- Búsqueda de productos por nombre.
- Filtrado por categorías.
- Consulta de precios y disponibilidad.
- Carrito de compras.
- Registro e inicio de sesión.
- Gestión de direcciones de entrega.
- Realización y consulta de pedidos.
- Seguimiento del estado de los pedidos.
- Perfil de usuario.

### ⚙️ Administración
- Panel de control administrativo.
- Gestión de productos.
- Gestión de categorías.
- Visualización y administración de pedidos.
- Actualización del estado de los pedidos.

---

## 🛠️ Tecnologías utilizadas

### Frontend
- [Next.js](https://nextjs.org/) — Framework de React.
- [React](https://react.dev/) — Biblioteca para interfaces de usuario.
- [TypeScript](https://www.typescriptlang.org/) — Tipado estático.
- [Tailwind CSS](https://tailwindcss.com/) — Estilos y diseño responsive.
- [shadcn/ui](https://ui.shadcn.com/) — Componentes de interfaz.
- [Lucide React](https://lucide.dev/) — Iconografía.
- [Sonner](https://sonner.emilkowal.ski/) — Notificaciones.

### Backend
- [.NET](https://dotnet.microsoft.com/) — Desarrollo de la API REST.
- [Entity Framework Core](https://learn.microsoft.com/ef/core/) — Acceso y gestión de datos.
- [PostgreSQL](https://www.postgresql.org/) — Base de datos.
- [Cloudinary](https://cloudinary.com/) — Almacenamiento de imágenes.

---

## 📂 Estructura del frontend

```text
## 📂 Estructura del proyecto

```text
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
│   └── next-themes+0.4.6.patch
│
├── public/
│   └── sweetclub_logo_transparente.png
│
├── services/
│   ├── autenticacion.service.ts
│   ├── carrito.service.ts
│   ├── categoria.service.ts
│   ├── direccion-entrega.service.ts
│   ├── pedido-admin.service.ts
│   ├── pedido.service.ts
│   └── producto.service.ts
│
└── types/
    ├── autenticacion.ts
    ├── carrito.ts
    ├── categoria.ts
    ├── direccion-entrega.ts
    ├── pedido.ts
    ├── producto.ts
    └── usuario.ts
```
```

---

## 🚀 Instalación y ejecución

### Requisitos previos

- Node.js
- npm
- .NET SDK
- PostgreSQL

### 1. Clonar el repositorio

```bash
git clone https://github.com/santynadamas/SweetClub.git
```

### 2. Acceder al proyecto

```bash
cd SweetClub
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar el backend

El backend requiere una instancia de PostgreSQL y su correspondiente cadena de conexión.

Configurar los datos de conexión y los servicios externos necesarios en la configuración de desarrollo del backend.

### 5. Iniciar el frontend

```bash
npm run dev
```

Abrir en el navegador:

```text
http://localhost:3000
```

> Para ejecutar la aplicación completa, también es necesario iniciar la API .NET y configurar la conexión del frontend con ella.

---

## 🎨 Diseño y experiencia de usuario

SweetClub utiliza una identidad visual inspirada en la repostería artesanal, con una estética cálida, moderna y minimalista.

La interfaz está diseñada para adaptarse a diferentes tamaños de pantalla, priorizando la navegación intuitiva y una experiencia de compra agradable.

---

## 🎯 Objetivo del proyecto

SweetClub forma parte de un proyecto de bootcamp de desarrollo Full Stack. Su propósito es aplicar conocimientos de desarrollo frontend y backend, integración con bases de datos, autenticación, gestión de información y construcción de una aplicación web funcional.

---

## 👨‍💻 Integrantes:

**Santiago Rojas y Mariano Martínez**

- GitHub: [@santynadamas](https://github.com/santynadamas)
- GitHub: [@mariano97m](https://github.com/mariano97m)

---

<p align="center">
  Hecho con ❤️ para los amantes de los postres.
</p>
