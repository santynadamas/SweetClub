
"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import type { Producto } from "@/types/producto";
import { BotonAgregarCarrito } from "@/components/interfaz/boton-agregar-carrito";

import { Search, ShoppingBag, X } from "lucide-react";

interface CatalogoProductosProps {
  productos: Producto[];
}

export function CatalogoProductos({
  productos,
}: CatalogoProductosProps) {
  const router = useRouter();
  const parametros = useSearchParams();

  const parametroCategoria = parametros.get("categoria");

  const [busqueda, setBusqueda] = useState("");

  const categorias = useMemo(
    () => [
      "Todos",
      ...new Set(productos.map((producto) => producto.categoria)),
    ],
    [productos]
  );

  // Obtener la categoría seleccionada directamente desde la URL.
  const categoriaSeleccionada =
    categorias.find(
      (categoria) =>
        categoria.toLowerCase().trim() ===
        parametroCategoria?.toLowerCase().trim()
    ) ?? "Todos";

  // Actualizar la categoría mediante la URL.
  function seleccionarCategoria(categoria: string) {
    if (categoria === "Todos") {
      router.push("/shop", { scroll: false });
      return;
    }

    router.push(
      `/shop?categoria=${encodeURIComponent(categoria)}`,
      { scroll: false }
    );
  }

  const productosFiltrados = useMemo(() => {
    return productos.filter((producto) => {
      const coincideNombre = producto.nombre
        .toLowerCase()
        .includes(busqueda.trim().toLowerCase());

      const coincideCategoria =
        categoriaSeleccionada === "Todos" ||
        producto.categoria.toLowerCase().trim() ===
          categoriaSeleccionada.toLowerCase().trim();

      return coincideNombre && coincideCategoria;
    });
  }, [productos, busqueda, categoriaSeleccionada]);

  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto w-full max-w-[1440px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-12">

        {/* ENCABEZADO */}
        <div className="mb-10 sm:mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            Explorá nuestro catálogo
          </p>

          <h1 className="mt-3 font-serif text-4xl text-foreground sm:text-5xl">
            Nuestra tienda
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            Descubrí todos nuestros productos y encontrá tus favoritos.
          </p>
        </div>

        {/* BUSCADOR */}
        <div className="mb-8">
          <div className="flex items-center gap-3 rounded-xl bg-card px-4 py-3 transition-colors focus-within:ring-1 focus-within:ring-primary">
            <Search size={20} className="shrink-0 text-primary" />

            <input
              type="text"
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
              placeholder="Buscar productos..."
              className="w-full bg-transparent text-sm text-card-foreground outline-none placeholder:text-muted-foreground"
            />

            {busqueda && (
              <button
                type="button"
                onClick={() => setBusqueda("")}
                aria-label="Limpiar búsqueda"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* FILTROS */}
        <div className="mb-10 flex flex-wrap gap-2">
          {categorias.map((categoria) => (
            <button
              key={categoria}
              type="button"
              onClick={() => seleccionarCategoria(categoria)}
              aria-pressed={categoriaSeleccionada === categoria}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                categoriaSeleccionada === categoria
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-card-foreground hover:bg-secondary"
              }`}
            >
              {categoria}
            </button>
          ))}
        </div>

        {/* RESULTADOS */}
        <div className="mb-6 flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-foreground">
            {productosFiltrados.length}{" "}
            {productosFiltrados.length === 1
              ? "producto encontrado"
              : "productos encontrados"}
          </p>
        </div>

        {/* LISTADO DE PRODUCTOS */}
        {productosFiltrados.length === 0 ? (
          <div className="rounded-2xl bg-card px-6 py-20 text-center">
            <ShoppingBag
              size={40}
              className="mx-auto text-primary"
            />

            <h2 className="mt-5 text-lg font-semibold text-card-foreground">
              No encontramos productos
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Probá con otra búsqueda o seleccioná una categoría diferente.
            </p>

            <button
              type="button"
              onClick={() => {
                setBusqueda("");
                seleccionarCategoria("Todos");
              }}
              className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Ver todos los productos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {productosFiltrados.map((producto) => (
              <article
                key={producto.id}
                className="group overflow-hidden rounded-2xl bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                {/* ETIQUETA */}
                <div className="px-5 pt-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                    SweetClub
                  </span>
                </div>

                {/* IMAGEN */}
                <div className="relative mt-4 aspect-[16/9] overflow-hidden bg-muted">
                  {producto.imagenUrl ? (
                    <img
                      src={producto.imagenUrl}
                      alt={producto.nombre}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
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
                  <h2 className="font-serif text-xl text-card-foreground sm:text-2xl">
                    {producto.nombre}
                  </h2>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {producto.categoria}
                  </p>

                  {/* PRECIO Y STOCK */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-lg font-semibold text-foreground">
                      {producto.precio.toLocaleString("es-PY")} Gs.
                    </p>

                    <p className="text-xs text-muted-foreground">
                      Stock: {producto.stock}
                    </p>
                  </div>

                  {/* BOTÓN */}
                  <div className="mt-4">
                    <BotonAgregarCarrito
                      productoId={producto.id}
                      stock={producto.stock}
                    />
                  </div>
                </div>
              </article>
            ))}

          </div>
        )}
      </section>
    </main>
  );
}
