
/* eslint-disable @next/next/no-img-element */

import { Suspense } from "react";
import { randomInt } from "node:crypto";
import Link from "next/link";

import { obtenerProductos } from "@/services/producto.service";
import { BotonAgregarCarrito } from "@/components/interfaz/boton-agregar-carrito";

import {
  ArrowRight,
  Gem,
  Truck,
  Heart,
} from "lucide-react";

async function ContenidoHome() {
  const productos = await obtenerProductos();

  // Mezclar los productos en el servidor.
  const productosAleatorios = [...productos];

  for (let i = productosAleatorios.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);

    [productosAleatorios[i], productosAleatorios[j]] = [
      productosAleatorios[j],
      productosAleatorios[i],
    ];
  }

  // Producto principal.
  const productoDestacado = productosAleatorios[0];

  const categorias = [
    {
      nombre: "Tiramisú",
      filtro: "tiramisú",
      descripcion: "Tradición en cada cucharada.",
      productos: productosAleatorios.filter(
        (producto) =>
          producto.categoria.trim().toLowerCase() === "tiramisú"
      ),
    },
    {
      nombre: "Helados",
      filtro: "helado",
      descripcion: "Refrescá tus mejores momentos.",
      productos: productosAleatorios.filter(
        (producto) =>
          producto.categoria.trim().toLowerCase() === "helado"
      ),
    },
  ];

  const categoriasDisponibles = categorias.filter(
    (categoria) => categoria.productos.length > 0
  );

  // Seleccionar un producto diferente para cada categoría.
  const productosCategorias = categoriasDisponibles.map(
    (categoria) =>
      categoria.productos.find(
        (producto) => producto.id !== productoDestacado?.id
      ) ?? categoria.productos[0]
  );

  // Seleccionar otro producto para la sección SweetClub.
  const productoSobre = productosAleatorios.find(
    (producto) =>
      producto.id !== productoDestacado?.id &&
      !productosCategorias.some(
        (productoCategoria) =>
          productoCategoria.id === producto.id
      )
  ) ?? productoDestacado;

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">

      {/* HERO */}
      <section className="grid lg:min-h-[620px] lg:grid-cols-2">

        {/* TEXTO */}
        <div className="flex items-center bg-secondary px-6 py-16 sm:px-10 sm:py-20 lg:px-12 xl:px-20">
          <div className="mx-auto w-full max-w-xl">

            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-12 bg-primary" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                Dulces momentos
              </p>
            </div>

            <h1 className="text-5xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Un gusto
              <br />
              que se{" "}
              <span className="font-serif italic text-primary">
                comparte.
              </span>
            </h1>

            <p className="mt-7 max-w-md text-base leading-7 text-muted-foreground sm:text-lg">
              Descubrí nuestros tiramisús y helados,
              hechos para disfrutar de esos pequeños momentos.
            </p>

            <Link
              href="/shop"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:brightness-110"
            >
              Explorar productos
              <ArrowRight size={17} />
            </Link>

            {/* PRODUCTO DESTACADO */}
            {productoDestacado && (
              <div className="mt-10 w-full max-w-sm overflow-hidden rounded-2xl bg-card shadow-sm">

                {/* ETIQUETA */}
                <div className="px-5 pt-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                    Para empezar
                  </span>
                </div>

                {/* IMAGEN */}
                <div className="relative mt-4 aspect-[16/9] overflow-hidden bg-muted">
                  {productoDestacado.imagenUrl ? (
                    <img
                      src={productoDestacado.imagenUrl}
                      alt={productoDestacado.nombre}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="font-serif text-xl text-muted-foreground">
                        SweetClub
                      </span>
                    </div>
                  )}
                </div>

                {/* INFORMACIÓN */}
                <div className="p-5">
                  <h3 className="font-serif text-2xl text-card-foreground">
                    {productoDestacado.nombre}
                  </h3>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {productoDestacado.categoria}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-lg font-semibold text-foreground">
                      {productoDestacado.precio.toLocaleString("es-PY")} Gs.
                    </p>

                    <BotonAgregarCarrito
                      productoId={productoDestacado.id}
                      stock={productoDestacado.stock}
                    />
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* FOTOGRAFÍA PRINCIPAL */}
        <div className="relative min-h-[320px] overflow-hidden bg-muted sm:min-h-[420px] lg:min-h-full">
          {productoDestacado?.imagenUrl ? (
            <img
              src={productoDestacado.imagenUrl}
              alt={productoDestacado.nombre}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[320px] items-center justify-center">
              <span className="font-serif text-3xl text-foreground">
                SweetClub
              </span>
            </div>
          )}
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section
        id="productos"
        className="mx-auto w-full max-w-[1440px] scroll-mt-24 px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="mb-10 flex flex-col items-center text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            Descubrí nuestra selección
          </p>

          <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">
            Elegí tu favorito
          </h2>
        </div>

        {categoriasDisponibles.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {categoriasDisponibles.map((categoria, indice) => {
              const productoCategoria = productosCategorias[indice];

              if (!productoCategoria) return null;

              return (
                <Link
                  key={categoria.nombre}
                  href={`/shop?categoria=${encodeURIComponent(categoria.filtro)}`}
                  className="group overflow-hidden rounded-xl bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  {/* IMAGEN */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                    {productoCategoria.imagenUrl ? (
                      <img
                        src={productoCategoria.imagenUrl}
                        alt={productoCategoria.nombre}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <span className="font-serif text-xl text-foreground">
                          {categoria.nombre}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* INFORMACIÓN */}
                  <div className="flex items-center justify-between gap-4 p-5 sm:p-7">
                    <div>
                      <h3 className="font-serif text-2xl text-card-foreground sm:text-3xl">
                        {categoria.nombre}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {categoria.descripcion}
                      </p>
                    </div>

                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowRight size={18} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="py-14 text-center">
            <p className="font-medium text-foreground">
              Próximamente tendremos productos para descubrir.
            </p>

            <p className="mt-2 text-sm text-muted-foreground">
              Volvé pronto para conocer nuestras novedades.
            </p>
          </div>
        )}
      </section>

      {/* BENEFICIOS */}
      <section className="mx-auto w-full max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 py-8 sm:grid-cols-3 sm:gap-5">

          <div className="flex flex-col items-center text-center">
            <Gem
              size={27}
              strokeWidth={1.4}
              className="text-primary"
            />

            <h3 className="mt-3 text-sm font-semibold text-foreground">
              Calidad seleccionada
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              Productos pensados para disfrutar.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <Truck
              size={27}
              strokeWidth={1.4}
              className="text-primary"
            />

            <h3 className="mt-3 text-sm font-semibold text-foreground">
              Envíos a todo el país
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              Recibí tus pedidos en casa.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <Heart
              size={27}
              strokeWidth={1.4}
              className="text-primary"
            />

            <h3 className="mt-3 text-sm font-semibold text-foreground">
              Experiencia SweetClub
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              Más que postres, momentos.
            </p>
          </div>

        </div>
      </section>

      {/* SOBRE SWEETCLUB */}
      <section
        id="about"
        className="scroll-mt-24 px-5 pb-12 sm:px-8 lg:px-12"
      >
        <div className="relative mx-auto flex max-w-[1440px] flex-col overflow-hidden rounded-2xl bg-primary text-primary-foreground md:min-h-[320px] md:flex-row">

          {/* FOTOGRAFÍA */}
          {productoSobre?.imagenUrl && (
            <div className="relative min-h-[230px] w-full overflow-hidden md:min-h-[320px] md:w-1/2">
              <img
                src={productoSobre.imagenUrl}
                alt={productoSobre.nombre}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          )}

          {/* TEXTO */}
          <div className="flex flex-1 flex-col justify-center gap-6 p-7 sm:p-10 md:flex-row md:items-center md:justify-between md:gap-8">
            <div className="max-w-md">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary-foreground/70">
                SweetClub
              </p>

              <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
                Más que postres,
                <br />
                creamos momentos.
              </h2>

              <p className="mt-3 text-sm leading-6 text-primary-foreground/75">
                Un espacio para descubrir sabores y disfrutar de algo especial.
              </p>
            </div>

            <Link
              href="/acerca-de"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-primary-foreground/50 px-6 py-3 text-sm text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary md:self-center"
            >
              Conocé más
              <ArrowRight size={16} />
            </Link>no
          </div>
        </div>
      </section>

    </main>
  );
}

function CargandoHome() {
  return (
    <main className="min-h-screen animate-pulse bg-background">
      <div className="grid lg:min-h-[620px] lg:grid-cols-2">
        <div className="min-h-[400px] bg-secondary" />
        <div className="min-h-[320px] bg-muted" />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto h-8 max-w-xs rounded bg-muted" />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="aspect-[16/9] rounded-xl bg-muted" />
          <div className="aspect-[16/9] rounded-xl bg-muted" />
        </div>

        <div className="mt-16 h-28 rounded-xl bg-muted" />
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<CargandoHome />}>
      <ContenidoHome />
    </Suspense>
  );
}
