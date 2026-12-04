
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";

import type { Carrito } from "@/types/carrito";
import { ConfirmarCompraCliente } from "@/components/interfaz/confirmar-compra";

import {
  obtenerCarrito,
  actualizarCantidadCarrito,
  eliminarProductoCarrito,
  vaciarCarrito,
} from "@/services/carrito.service";

export function CarritoCliente() {
  const [carrito, setCarrito] = useState<Carrito | null>(null);
  const [cargando, setCargando] = useState(true);
  const [procesando, setProcesando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let activo = true;

    obtenerCarrito()
      .then((datos) => {
        if (activo) {
          setCarrito(datos);
          setError("");
        }
      })
      .catch((error: unknown) => {
        if (activo) {
          setError(
            error instanceof Error
              ? error.message
              : "No se pudo cargar el carrito."
          );
        }
      })
      .finally(() => {
        if (activo) {
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
  }, []);

  async function cargarCarrito() {
    const datos = await obtenerCarrito();
    setCarrito(datos);
    setError("");
  }

  async function manejarCantidad(
    productoId: number,
    cantidad: number
  ) {
    const detalleAnterior = carrito?.detalles.find(
      (detalle) => detalle.productoId === productoId
    );

    if (!detalleAnterior) return;

    const cantidadAnterior = detalleAnterior.cantidad;
    const diferencia = Math.abs(cantidad - cantidadAnterior);
    const nombreProducto = detalleAnterior.nombreProducto;

    try {
      setProcesando(true);
      setError("");

      await actualizarCantidadCarrito(productoId, cantidad);
      await cargarCarrito();

      if (cantidad > cantidadAnterior) {
        toast("Producto agregado", {
          description: `Agregaste ${diferencia} ${
            diferencia === 1 ? "unidad" : "unidades"
          } de ${nombreProducto}. Ahora tenés ${cantidad}.`,
          icon: <Plus size={19} className="text-primary" />,
        });
      } else {
        toast("Producto actualizado", {
          description: `Quitaste ${diferencia} ${
            diferencia === 1 ? "unidad" : "unidades"
          } de ${nombreProducto}. Ahora tenés ${cantidad}.`,
          icon: <Minus size={19} className="text-primary" />,
        });
      }
    } catch (error: unknown) {
      const mensaje =
        error instanceof Error
          ? error.message
          : "No se pudo actualizar la cantidad.";

      setError(mensaje);

      toast.error("No se pudo actualizar", {
        description: mensaje,
      });
    } finally {
      setProcesando(false);
    }
  }

  async function manejarEliminar(productoId: number) {
    const detalle = carrito?.detalles.find(
      (item) => item.productoId === productoId
    );

    if (!detalle) return;

    const nombreProducto = detalle.nombreProducto;
    const cantidadEliminada = detalle.cantidad;

    try {
      setProcesando(true);
      setError("");

      await eliminarProductoCarrito(productoId);
      await cargarCarrito();

      toast("Producto eliminado", {
        description: `Se eliminaron ${cantidadEliminada} ${
          cantidadEliminada === 1 ? "unidad" : "unidades"
        } de ${nombreProducto}.`,
        icon: <Trash2 size={19} className="text-primary" />,
      });
    } catch (error: unknown) {
      const mensaje =
        error instanceof Error
          ? error.message
          : "No se pudo eliminar el producto.";

      setError(mensaje);

      toast.error("No se pudo eliminar", {
        description: mensaje,
      });
    } finally {
      setProcesando(false);
    }
  }

  async function manejarVaciar() {
    if (!window.confirm("¿Deseas vaciar todo el carrito?")) {
      return;
    }

    const cantidadProductos =
      carrito?.detalles.reduce(
        (total, detalle) => total + detalle.cantidad,
        0
      ) ?? 0;

    try {
      setProcesando(true);
      setError("");

      await vaciarCarrito();
      await cargarCarrito();

      toast("Carrito vaciado", {
        description: `Se eliminaron ${cantidadProductos} ${
          cantidadProductos === 1 ? "un producto" : "productos"
        } de tu carrito.`,
        icon: <ShoppingBag size={19} className="text-primary" />,
      });
    } catch (error: unknown) {
      const mensaje =
        error instanceof Error
          ? error.message
          : "No se pudo vaciar el carrito.";

      setError(mensaje);

      toast.error("No se pudo vaciar el carrito", {
        description: mensaje,
      });
    } finally {
      setProcesando(false);
    }
  }

  if (cargando) {
    return (
      <div className="py-20 text-center text-muted-foreground">
        Cargando tu carrito...
      </div>
    );
  }

  if (error && !carrito) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <p className="text-card-foreground">{error}</p>

        <p className="mt-2 text-sm text-muted-foreground">
          Inicia sesión con una cuenta de cliente para consultar tu carrito.
        </p>

        <Link
          href="/iniciar-sesion"
          className="mt-6 inline-flex rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
        >
          Iniciar sesión
        </Link>
      </div>
    );
  }

  if (!carrito || carrito.detalles.length === 0) {
    return (
      <div className="rounded-3xl border border-border bg-card px-6 py-16 text-center">
        <ShoppingBag
          size={48}
          strokeWidth={1.3}
          className="mx-auto text-primary"
        />

        <h2 className="mt-5 text-2xl font-bold text-card-foreground">
          Tu carrito está vacío
        </h2>

        <p className="mt-2 text-muted-foreground">
          Todavía no agregaste ningún producto.
        </p>

        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
        >
          Explorar productos
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {carrito.detalles.length} productos en tu carrito
          </p>

          <button
            type="button"
            onClick={manejarVaciar}
            disabled={procesando}
            className="flex items-center gap-2 text-sm font-semibold text-red-600 transition-colors hover:text-red-800 disabled:opacity-50 dark:text-red-400 dark:hover:text-red-300"
          >
            <Trash2 size={16} />
            Vaciar carrito
          </button>
        </div>

        {carrito.detalles.map((detalle) => (
          <article
            key={detalle.id}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-card-foreground">
                {detalle.nombreProducto}
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                {detalle.precioUnitario.toLocaleString("es-PY")} Gs. por unidad
              </p>

              <p className="mt-2 font-bold text-primary">
                {detalle.subtotal.toLocaleString("es-PY")} Gs.
              </p>
            </div>

            <div className="flex items-center justify-between gap-5 sm:justify-end">
              <div className="flex items-center gap-3 rounded-full border border-border px-3 py-2">
                <button
                  type="button"
                  aria-label="Disminuir cantidad"
                  disabled={procesando || detalle.cantidad <= 1}
                  onClick={() =>
                    manejarCantidad(
                      detalle.productoId,
                      detalle.cantidad - 1
                    )
                  }
                  className="text-primary disabled:opacity-30"
                >
                  <Minus size={16} />
                </button>

                <span className="min-w-5 text-center text-sm font-bold text-card-foreground">
                  {detalle.cantidad}
                </span>

                <button
                  type="button"
                  aria-label="Aumentar cantidad"
                  disabled={procesando}
                  onClick={() =>
                    manejarCantidad(
                      detalle.productoId,
                      detalle.cantidad + 1
                    )
                  }
                  className="text-primary disabled:opacity-50"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                type="button"
                aria-label={`Eliminar ${detalle.nombreProducto}`}
                disabled={procesando}
                onClick={() => manejarEliminar(detalle.productoId)}
                className="text-red-500 transition-colors hover:text-red-700 disabled:opacity-50 dark:text-red-400 dark:hover:text-red-300"
              >
                <Trash2 size={19} />
              </button>
            </div>
          </article>
        ))}

        {error && (
          <p className="text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </section>

      <aside className="h-fit rounded-3xl border border-border bg-card p-6">
        <h2 className="text-xl font-bold text-card-foreground">
          Resumen del pedido
        </h2>

        <div className="mt-6 flex justify-between border-b border-border pb-4 text-sm text-muted-foreground">
          <span>Productos</span>
          <span>{carrito.detalles.length}</span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-semibold text-card-foreground">
            Total
          </span>

          <span className="text-xl font-extrabold text-primary">
            {carrito.total.toLocaleString("es-PY")} Gs.
          </span>
        </div>

        <div className="mt-7 border-t border-border pt-6">
          <ConfirmarCompraCliente />
        </div>
      </aside>
    </div>
  );
}
