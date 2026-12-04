
/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import { ImagePlus, X } from "lucide-react";

import type { Categoria } from "@/types/categoria";
import type { Producto } from "@/types/producto";

import { obtenerCategorias } from "@/services/categoria.service";
import {
  crearProducto,
  actualizarProducto,
  actualizarImagenProducto,
} from "@/services/producto.service";

interface FormularioProductoProps {
  alCancelar: () => void;
  alCrear: () => void;
  producto?: Producto;
}

export function FormularioProducto({
  alCancelar,
  alCrear,
  producto,
}: FormularioProductoProps) {
  const [categorias, establecerCategorias] = useState<Categoria[]>([]);

  const [nombre, establecerNombre] = useState(producto?.nombre ?? "");
  const [descripcion, establecerDescripcion] = useState(
    producto?.descripcion ?? ""
  );
  const [precio, establecerPrecio] = useState(
    producto ? String(producto.precio) : ""
  );
  const [stock, establecerStock] = useState(
    producto ? String(producto.stock) : ""
  );
  const [categoriaId, establecerCategoriaId] = useState(
    producto ? String(producto.categoriaId) : ""
  );

  const [imagen, establecerImagen] = useState<File | null>(null);
  const [vistaPrevia, establecerVistaPrevia] = useState<string | null>(null);

  const [cargando, establecerCargando] = useState(false);
  const [error, establecerError] = useState("");

  const estaEditando = Boolean(producto);

  const claseInput =
    "w-full min-w-0 rounded-xl border border-input bg-background px-3.5 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-ring sm:px-4";

  useEffect(() => {
    let componenteActivo = true;

    obtenerCategorias()
      .then((resultado) => {
        if (componenteActivo) {
          establecerCategorias(resultado);
        }
      })
      .catch(() => {
        if (componenteActivo) {
          establecerError("No se pudieron cargar las categorías.");
        }
      });

    return () => {
      componenteActivo = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (vistaPrevia) {
        URL.revokeObjectURL(vistaPrevia);
      }
    };
  }, [vistaPrevia]);

  async function manejarEnvio(
    evento: React.FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();
    establecerError("");

    if (!nombre.trim() || !precio || !stock || !categoriaId) {
      establecerError("Completá todos los campos obligatorios.");
      return;
    }

    const precioNumerico = Number(precio);
    const stockNumerico = Number(stock);

    if (
      !Number.isFinite(precioNumerico) ||
      precioNumerico <= 0 ||
      !Number.isInteger(stockNumerico) ||
      stockNumerico < 0
    ) {
      establecerError("Revisá el precio y el stock ingresados.");
      return;
    }

    if (imagen && imagen.size > 10 * 1024 * 1024) {
      establecerError("La imagen no puede superar los 10 MB.");
      return;
    }

    try {
      establecerCargando(true);

      if (producto) {
        await actualizarProducto(producto.id, {
          nombre: nombre.trim(),
          descripcion: descripcion.trim() || null,
          precio: precioNumerico,
          stock: stockNumerico,
          categoriaId: Number(categoriaId),
        });

        if (imagen) {
          const formularioImagen = new FormData();
          formularioImagen.append("Imagen", imagen);

          await actualizarImagenProducto(
            producto.id,
            formularioImagen
          );
        }
      } else {
        const formulario = new FormData();

        formulario.append("Nombre", nombre.trim());
        formulario.append("Descripcion", descripcion.trim());
        formulario.append("Precio", String(precioNumerico));
        formulario.append("Stock", String(stockNumerico));
        formulario.append("CategoriaId", categoriaId);

        if (imagen) {
          formulario.append("Imagen", imagen);
        }

        await crearProducto(formulario);
      }

      alCrear();
    } catch (error) {
      establecerError(
        error instanceof Error
          ? error.message
          : estaEditando
            ? "No se pudo actualizar el producto."
            : "No se pudo registrar el producto."
      );
    } finally {
      establecerCargando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-0 sm:items-center sm:p-4">
      <div className="flex h-[100dvh] w-full flex-col overflow-hidden border border-border bg-card text-card-foreground shadow-xl sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-2xl">
        {/* ENCABEZADO */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6 sm:py-5">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-card-foreground sm:text-xl">
              {estaEditando ? "Editar producto" : "Nuevo producto"}
            </h2>

            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {estaEditando
                ? "Modificá los datos del producto."
                : "Completá los datos del producto."}
            </p>
          </div>

          <button
            type="button"
            onClick={alCancelar}
            className="flex size-10 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Cerrar formulario"
          >
            <X size={21} />
          </button>
        </div>

        {/* FORMULARIO */}
        <form
          onSubmit={manejarEnvio}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain p-4 sm:p-6">
            {/* NOMBRE */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-card-foreground">
                Nombre *
              </label>

              <input
                value={nombre}
                onChange={(evento) =>
                  establecerNombre(evento.target.value)
                }
                maxLength={150}
                required
                className={claseInput}
                placeholder="Ej. Tiramisú clásico"
              />
            </div>

            {/* DESCRIPCIÓN */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-card-foreground">
                Descripción
              </label>

              <textarea
                value={descripcion}
                onChange={(evento) =>
                  establecerDescripcion(evento.target.value)
                }
                rows={3}
                className={`${claseInput} resize-none`}
                placeholder="Describí el producto..."
              />
            </div>

            {/* PRECIO Y STOCK */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-card-foreground">
                  Precio (Gs.) *
                </label>

                <input
                  type="number"
                  min="1"
                  step="1"
                  value={precio}
                  onChange={(evento) =>
                    establecerPrecio(evento.target.value)
                  }
                  required
                  className={claseInput}
                  placeholder="25000"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-card-foreground">
                  Stock *
                </label>

                <input
                  type="number"
                  min="0"
                  step="1"
                  value={stock}
                  onChange={(evento) =>
                    establecerStock(evento.target.value)
                  }
                  required
                  className={claseInput}
                  placeholder="20"
                />
              </div>
            </div>

            {/* CATEGORÍA */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-card-foreground">
                Categoría *
              </label>

              <select
                value={categoriaId}
                onChange={(evento) =>
                  establecerCategoriaId(evento.target.value)
                }
                required
                className={claseInput}
              >
                <option value="">Seleccioná una categoría</option>

                {categorias.map((categoria) => (
                  <option key={categoria.id} value={categoria.id}>
                    {categoria.nombre}
                  </option>
                ))}
              </select>

              {categorias.length === 0 && (
                <p className="mt-2 text-xs text-muted-foreground">
                  No hay categorías disponibles o todavía se están cargando.
                </p>
              )}
            </div>

            {/* IMAGEN */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-card-foreground">
                Fotografía del producto
              </label>

              <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-background p-4 text-center transition-colors hover:border-ring sm:p-5">
                {vistaPrevia || producto?.imagenUrl ? (
                  <img
                    src={vistaPrevia ?? producto?.imagenUrl ?? ""}
                    alt="Vista previa del producto"
                    className="max-h-48 max-w-full rounded-lg object-contain"
                  />
                ) : (
                  <>
                    <ImagePlus size={30} className="text-primary" />

                    <p className="mt-3 text-sm font-semibold text-foreground">
                      Seleccioná una imagen
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      JPG, PNG o WEBP. Máximo 10 MB.
                    </p>
                  </>
                )}

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(evento) => {
                    const archivo = evento.target.files?.[0] ?? null;

                    establecerImagen(archivo);
                    establecerVistaPrevia(
                      archivo ? URL.createObjectURL(archivo) : null
                    );
                  }}
                />
              </label>

              {estaEditando && (
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  Si no seleccionás otra imagen, se conservará la actual.
                </p>
              )}
            </div>

            {/* MENSAJE DE ERROR */}
            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
                {error}
              </p>
            )}
          </div>

          {/* BOTONES */}
          <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-border bg-card p-4 sm:flex-row sm:justify-end sm:gap-3 sm:px-6 sm:py-4">
            <button
              type="button"
              onClick={alCancelar}
              disabled={cargando}
              className="w-full rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted disabled:opacity-50 sm:w-auto"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={cargando || categorias.length === 0}
              className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {cargando
                ? estaEditando
                  ? "Actualizando..."
                  : "Registrando..."
                : estaEditando
                  ? "Guardar cambios"
                  : "Guardar producto"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
