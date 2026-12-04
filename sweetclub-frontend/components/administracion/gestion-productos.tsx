
/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Pencil, Search } from "lucide-react";
import { toast } from "sonner";

import type { Producto } from "@/types/producto";
import { FormularioProducto } from "@/components/administracion/formulario-producto";
import { eliminarProducto } from "@/services/producto.service";

interface GestionProductosProps {
  productos: Producto[];
}

export function GestionProductos({
  productos,
}: GestionProductosProps) {
  const [mostrarFormulario, establecerMostrarFormulario] =
    useState(false);

  const [productoEditando, establecerProductoEditando] =
    useState<Producto | null>(null);

  const [productoEliminando, establecerProductoEliminando] =
    useState<number | null>(null);

  const [busqueda, establecerBusqueda] = useState("");
  const [error, establecerError] = useState("");

  const router = useRouter();

  const productosFiltrados = productos.filter((producto) => {
    const termino = busqueda.trim().toLowerCase();

    return (
      producto.nombre.toLowerCase().includes(termino) ||
      (producto.descripcion ?? "").toLowerCase().includes(termino)
    );
  });

  function manejarCreacion() {
    const estabaEditando = productoEditando !== null;
    const nombreProducto = productoEditando?.nombre;

    establecerMostrarFormulario(false);
    establecerProductoEditando(null);

    if (estabaEditando) {
      toast("Producto actualizado", {
        description: `${nombreProducto} se actualizó correctamente.`,
        icon: <Pencil size={19} className="text-primary" />,
      });
    } else {
      toast("¡Producto creado!", {
        description: "El nuevo producto se agregó al catálogo de SweetClub.",
        icon: <Plus size={19} className="text-primary" />,
      });
    }

    router.refresh();
  }

  function manejarEdicion(producto: Producto) {
    establecerError("");
    establecerProductoEditando(producto);
  }

  function manejarCancelacion() {
    establecerMostrarFormulario(false);
    establecerProductoEditando(null);
  }

  async function manejarEliminacion(id: number, nombre: string) {
    const confirmar = window.confirm(
      `¿Estás seguro de que querés eliminar "${nombre}"?`
    );

    if (!confirmar) {
      return;
    }

    try {
      establecerError("");
      establecerProductoEliminando(id);

      await eliminarProducto(id);

      toast("Producto eliminado", {
        description: `${nombre} se eliminó correctamente del catálogo.`,
        icon: <Trash2 size={19} className="text-primary" />,
      });

      router.refresh();
    } catch (error: unknown) {
      const mensaje =
        error instanceof Error
          ? error.message
          : "No se pudo eliminar el producto.";

      establecerError(mensaje);

      toast.error("No se pudo eliminar el producto", {
        description: mensaje,
      });
    } finally {
      establecerProductoEliminando(null);
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-1 sm:space-y-8 sm:px-0">
      {/* ENCABEZADO */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.15em] text-primary sm:text-sm">
            ADMINISTRACIÓN
          </p>

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Productos
          </h1>

          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Consultá y administrá los productos de SweetClub.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            establecerProductoEditando(null);
            establecerMostrarFormulario(true);
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 sm:w-auto"
        >
          <Plus size={19} />
          Nuevo producto
        </button>
      </section>

      {/* CONTADOR */}
      <section className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <p className="text-xs font-medium text-muted-foreground sm:text-sm">
          Productos registrados
        </p>

        <p className="mt-1 text-2xl font-extrabold text-card-foreground sm:mt-2 sm:text-3xl">
          {productos.length}
        </p>
      </section>

      {/* ERROR GENERAL */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {/* LISTADO */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        {/* CABECERA Y BUSCADOR */}
        <div className="flex flex-col gap-4 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
          <div>
            <h2 className="text-sm font-bold text-card-foreground sm:text-base">
              Listado de productos
            </h2>

            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {productosFiltrados.length} de {productos.length} productos
            </p>
          </div>

          <div className="relative w-full sm:max-w-sm">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary"
            />

            <input
              type="text"
              value={busqueda}
              onChange={(evento) =>
                establecerBusqueda(evento.target.value)
              }
              placeholder="Buscar productos..."
              className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring sm:h-12 sm:pl-11"
            />
          </div>
        </div>

        {/* ESTADOS VACÍOS */}
        {productos.length === 0 ? (
          <div className="px-4 py-10 sm:p-6">
            <p className="text-sm text-muted-foreground">
              Todavía no hay productos registrados.
            </p>
          </div>
        ) : productosFiltrados.length === 0 ? (
          <div className="px-4 py-12 text-center sm:px-6">
            <Search size={32} className="mx-auto text-primary" />

            <h3 className="mt-4 text-sm font-bold text-card-foreground sm:text-base">
              No se encontraron productos
            </h3>

            <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
              Probá con otro nombre o descripción.
            </p>
          </div>
        ) : (
          /* PRODUCTOS */
          <div className="divide-y divide-border">
            {productosFiltrados.map((producto) => (
              <article
                key={producto.id}
                className="flex flex-col gap-4 px-4 py-4 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-5"
              >
                {/* INFORMACIÓN DEL PRODUCTO */}
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  {producto.imagenUrl ? (
                    <img
                      src={producto.imagenUrl}
                      alt={producto.nombre}
                      className="size-14 shrink-0 rounded-xl object-cover sm:size-16"
                    />
                  ) : (
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-muted text-center text-[10px] text-muted-foreground sm:size-16 sm:text-xs">
                      Sin imagen
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-sm font-bold text-card-foreground sm:text-base">
                      {producto.nombre}
                    </h3>

                    <p className="mt-1 line-clamp-2 break-words text-xs leading-5 text-muted-foreground sm:text-sm">
                      {producto.descripcion || "Sin descripción"}
                    </p>
                  </div>
                </div>

                {/* PRECIO, STOCK Y ACCIONES */}
                <div className="flex items-center justify-between gap-3 border-t border-border/70 pt-3 sm:shrink-0 sm:justify-end sm:gap-4 sm:border-0 sm:pt-0">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-primary sm:text-base">
                      {producto.precio.toLocaleString("es-PY")} Gs.
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      Stock: {producto.stock}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => manejarEdicion(producto)}
                      disabled={productoEliminando !== null}
                      className="flex size-9 items-center justify-center rounded-xl text-primary transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40 sm:size-10"
                      title="Editar producto"
                      aria-label={`Editar ${producto.nombre}`}
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        manejarEliminacion(producto.id, producto.nombre)
                      }
                      disabled={productoEliminando !== null}
                      className="flex size-9 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 dark:text-red-400 dark:hover:bg-red-950/40 sm:size-10"
                      title="Eliminar producto"
                      aria-label={`Eliminar ${producto.nombre}`}
                    >
                      {productoEliminando === producto.id ? (
                        <span className="text-xs">...</span>
                      ) : (
                        <Trash2 size={18} />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* FORMULARIO DE CREACIÓN */}
      {mostrarFormulario && (
        <FormularioProducto
          alCancelar={manejarCancelacion}
          alCrear={manejarCreacion}
        />
      )}

      {/* FORMULARIO DE EDICIÓN */}
      {productoEditando && (
        <FormularioProducto
          key={productoEditando.id}
          producto={productoEditando}
          alCancelar={manejarCancelacion}
          alCrear={manejarCreacion}
        />
      )}
    </div>
  );
}
