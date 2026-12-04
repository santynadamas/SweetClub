
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, X, Search } from "lucide-react";
import { toast } from "sonner";

import type { Categoria } from "@/types/categoria";
import {
  crearCategoria,
  actualizarCategoria,
  eliminarCategoria,
} from "@/services/categoria.service";

interface GestionCategoriasProps {
  categorias: Categoria[];
}

export function GestionCategorias({
  categorias,
}: GestionCategoriasProps) {
  const [mostrarFormulario, establecerMostrarFormulario] = useState(false);

  const [categoriaEditando, establecerCategoriaEditando] =
    useState<Categoria | null>(null);

  const [nombre, establecerNombre] = useState("");
  const [descripcion, establecerDescripcion] = useState("");
  const [busqueda, establecerBusqueda] = useState("");

  const [cargando, establecerCargando] = useState(false);

  const [categoriaEliminando, establecerCategoriaEliminando] =
    useState<number | null>(null);

  const [error, establecerError] = useState("");

  const router = useRouter();

  const categoriasFiltradas = categorias.filter((categoria) => {
    const termino = busqueda.trim().toLowerCase();

    return (
      categoria.nombre.toLowerCase().includes(termino) ||
      (categoria.descripcion ?? "").toLowerCase().includes(termino)
    );
  });

  const claseInput =
    "w-full min-w-0 rounded-xl border border-input bg-background px-3.5 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring disabled:opacity-60 sm:px-4";

  function abrirFormulario(categoria?: Categoria) {
    establecerError("");
    establecerCategoriaEditando(categoria ?? null);
    establecerNombre(categoria?.nombre ?? "");
    establecerDescripcion(categoria?.descripcion ?? "");
    establecerMostrarFormulario(true);
  }

  function cerrarFormulario() {
    establecerMostrarFormulario(false);
    establecerCategoriaEditando(null);
    establecerNombre("");
    establecerDescripcion("");
    establecerError("");
  }

  async function manejarGuardado(
    evento: React.FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (!nombre.trim()) {
      establecerError("El nombre de la categoría es obligatorio.");
      return;
    }

    try {
      establecerCargando(true);
      establecerError("");

      const datos = {
        nombre: nombre.trim(),
        descripcion: descripcion.trim() || null,
      };

      if (categoriaEditando) {
        await actualizarCategoria(categoriaEditando.id, datos);

        toast("Categoría actualizada", {
          description: `${datos.nombre} se actualizó correctamente.`,
          icon: <Pencil size={19} className="text-primary" />,
        });
      } else {
        await crearCategoria(datos);

        toast("¡Categoría creada!", {
          description: `${datos.nombre} se agregó correctamente a SweetClub.`,
          icon: <Plus size={19} className="text-primary" />,
        });
      }

      cerrarFormulario();
      router.refresh();
    } catch (error: unknown) {
      const mensaje =
        error instanceof Error
          ? error.message
          : "No se pudo guardar la categoría.";

      establecerError(mensaje);

      toast.error("No se pudo guardar la categoría", {
        description: mensaje,
      });
    } finally {
      establecerCargando(false);
    }
  }

  async function manejarEliminacion(categoria: Categoria) {
    const confirmar = window.confirm(
      `¿Estás seguro de que querés eliminar la categoría "${categoria.nombre}"?`
    );

    if (!confirmar) {
      return;
    }

    try {
      establecerError("");
      establecerCategoriaEliminando(categoria.id);

      await eliminarCategoria(categoria.id);

      toast("Categoría eliminada", {
        description: `${categoria.nombre} se eliminó correctamente.`,
        icon: <Trash2 size={19} className="text-primary" />,
      });

      router.refresh();
    } catch (error: unknown) {
      const mensaje =
        error instanceof Error
          ? error.message
          : "No se pudo eliminar la categoría.";

      establecerError(mensaje);

      toast.error("No se pudo eliminar la categoría", {
        description: mensaje,
      });
    } finally {
      establecerCategoriaEliminando(null);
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
            Categorías
          </h1>

          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Organizá y administrá las categorías de SweetClub.
          </p>
        </div>

        <button
          type="button"
          onClick={() => abrirFormulario()}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 sm:w-auto"
        >
          <Plus size={19} />
          Nueva categoría
        </button>
      </section>

      {/* CONTADOR */}
      <section className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <p className="text-xs font-medium text-muted-foreground sm:text-sm">
          Categorías registradas
        </p>

        <p className="mt-1 text-2xl font-extrabold text-card-foreground sm:mt-2 sm:text-3xl">
          {categorias.length}
        </p>
      </section>

      {/* ERROR GENERAL */}
      {error && !mostrarFormulario && (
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
              Listado de categorías
            </h2>

            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {categoriasFiltradas.length} de {categorias.length} categorías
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
              placeholder="Buscar categorías..."
              className={`h-11 pl-10 pr-4 sm:h-12 sm:pl-11 ${claseInput}`}
            />
          </div>
        </div>

        {/* ESTADOS VACÍOS */}
        {categorias.length === 0 ? (
          <div className="px-4 py-10 sm:p-6">
            <p className="text-sm text-muted-foreground">
              Todavía no hay categorías registradas.
            </p>
          </div>
        ) : categoriasFiltradas.length === 0 ? (
          <div className="px-4 py-12 text-center sm:px-6">
            <Search size={32} className="mx-auto text-primary" />

            <h3 className="mt-4 text-sm font-bold text-card-foreground sm:text-base">
              No se encontraron categorías
            </h3>

            <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
              Probá con otro nombre o descripción.
            </p>
          </div>
        ) : (
          /* ELEMENTOS DEL LISTADO */
          <div className="divide-y divide-border">
            {categoriasFiltradas.map((categoria) => (
              <article
                key={categoria.id}
                className="flex items-center justify-between gap-3 px-4 py-4 transition-colors hover:bg-muted/30 sm:gap-4 sm:px-6 sm:py-5"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="break-words text-sm font-bold text-card-foreground sm:text-base">
                    {categoria.nombre}
                  </h3>

                  <p className="mt-1 break-words text-xs leading-5 text-muted-foreground sm:text-sm">
                    {categoria.descripcion || "Sin descripción"}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => abrirFormulario(categoria)}
                    disabled={categoriaEliminando !== null}
                    className="flex size-9 items-center justify-center rounded-xl text-primary transition-colors hover:bg-muted disabled:opacity-40 sm:size-10"
                    title="Editar categoría"
                    aria-label={`Editar ${categoria.nombre}`}
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={() => manejarEliminacion(categoria)}
                    disabled={categoriaEliminando !== null}
                    className="flex size-9 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 dark:text-red-400 dark:hover:bg-red-950/40 sm:size-10"
                    title="Eliminar categoría"
                    aria-label={`Eliminar ${categoria.nombre}`}
                  >
                    {categoriaEliminando === categoria.id ? (
                      <span className="text-xs">...</span>
                    ) : (
                      <Trash2 size={18} />
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* MODAL DE CREACIÓN Y EDICIÓN */}
      {mostrarFormulario && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-0 sm:items-center sm:p-4">
          <div className="flex h-[100dvh] w-full flex-col overflow-hidden border border-border bg-card text-card-foreground shadow-xl sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-2xl">
            {/* ENCABEZADO DEL MODAL */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6 sm:py-5">
              <div className="min-w-0">
                <h2 className="text-lg font-extrabold text-card-foreground sm:text-xl">
                  {categoriaEditando
                    ? "Editar categoría"
                    : "Nueva categoría"}
                </h2>

                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  Completá los datos de la categoría.
                </p>
              </div>

              <button
                type="button"
                onClick={cerrarFormulario}
                disabled={cargando}
                className="flex size-10 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50"
                aria-label="Cerrar formulario"
              >
                <X size={20} />
              </button>
            </div>

            {/* FORMULARIO */}
            <form
              onSubmit={manejarGuardado}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain p-4 sm:p-6">
                <div>
                  <label
                    htmlFor="nombre-categoria"
                    className="mb-2 block text-sm font-semibold text-card-foreground"
                  >
                    Nombre
                  </label>

                  <input
                    id="nombre-categoria"
                    type="text"
                    value={nombre}
                    onChange={(evento) =>
                      establecerNombre(evento.target.value)
                    }
                    placeholder="Ej. Helados"
                    maxLength={100}
                    required
                    disabled={cargando}
                    className={claseInput}
                  />
                </div>

                <div>
                  <label
                    htmlFor="descripcion-categoria"
                    className="mb-2 block text-sm font-semibold text-card-foreground"
                  >
                    Descripción
                  </label>

                  <textarea
                    id="descripcion-categoria"
                    value={descripcion}
                    onChange={(evento) =>
                      establecerDescripcion(evento.target.value)
                    }
                    placeholder="Descripción de la categoría..."
                    rows={4}
                    maxLength={500}
                    disabled={cargando}
                    className={`${claseInput} resize-none`}
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
                    {error}
                  </div>
                )}
              </div>

              {/* BOTONES FIJOS */}
              <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-border bg-card p-4 sm:flex-row sm:justify-end sm:gap-3 sm:px-6 sm:py-4">
                <button
                  type="button"
                  onClick={cerrarFormulario}
                  disabled={cargando}
                  className="w-full rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted disabled:opacity-50 sm:w-auto"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  disabled={cargando}
                  className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {cargando
                    ? "Guardando..."
                    : categoriaEditando
                      ? "Guardar cambios"
                      : "Crear categoría"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
