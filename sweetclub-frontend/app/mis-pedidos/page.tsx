
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  CalendarDays,
  ChevronRight,
  LoaderCircle,
  ShoppingBag,
  History,
} from "lucide-react";

import type { Pedido } from "@/types/pedido";
import { obtenerMisPedidos } from "@/services/pedido.service";

function formatearPrecio(precio: number): string {
  return `${precio.toLocaleString("es-PY")} Gs.`;
}

function formatearFecha(fecha: string): string {
  return new Date(fecha).toLocaleDateString("es-PY", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function obtenerColorEstado(estado: string): string {
  switch (estado.toLowerCase()) {
    case "pendiente":
      return "border-amber-200 bg-amber-100 text-amber-800 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300";
    case "confirmado":
      return "border-blue-200 bg-blue-100 text-blue-800 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300";
    case "preparando":
    case "en preparación":
    case "en preparacion":
      return "border-purple-200 bg-purple-100 text-purple-800 dark:border-purple-900 dark:bg-purple-950/50 dark:text-purple-300";
    case "enviado":
      return "border-sky-200 bg-sky-100 text-sky-800 dark:border-sky-900 dark:bg-sky-950/50 dark:text-sky-300";
    case "entregado":
      return "border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300";
    case "cancelado":
      return "border-red-200 bg-red-100 text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300";
    default:
      return "border-border bg-muted text-muted-foreground";
  }
}

export default function MisPedidosPage() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarPedidos() {
      try {
        const datos = await obtenerMisPedidos();

        // Mostrar todo el historial de compras del usuario
        setPedidos(datos);
      } catch (error: unknown) {
        setError(
          error instanceof Error
            ? error.message
            : "No se pudo cargar tu historial de compras."
        );
      } finally {
        setCargando(false);
      }
    }

    void cargarPedidos();
  }, []);

  return (
    <main className="min-h-screen bg-background px-4 py-12 text-foreground">
      <div className="mx-auto max-w-5xl">
        {/* ENCABEZADO */}
        <div className="mb-10">
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
          >
            <ChevronRight className="h-4 w-4 rotate-180" />
            Volver a la tienda
          </Link>

          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
              <History className="h-7 w-7 text-secondary-foreground" />
            </div>

            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Historial de compras
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Consulta todas tus compras y revisa el estado de tus pedidos.
              </p>
            </div>
          </div>
        </div>

        {/* CARGANDO */}
        {cargando && (
          <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
            <LoaderCircle className="mb-4 h-9 w-9 animate-spin" />
            <p>Cargando tu historial de compras...</p>
          </div>
        )}

        {/* ERROR */}
        {!cargando && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/30">
            <p className="font-medium text-red-800 dark:text-red-300">
              {error}
            </p>

            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Intentar nuevamente
            </button>
          </div>
        )}

        {/* SIN COMPRAS */}
        {!cargando && !error && pedidos.length === 0 && (
          <div className="rounded-3xl border border-border bg-card px-6 py-16 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <ShoppingBag className="h-8 w-8 text-secondary-foreground" />
            </div>

            <h2 className="text-xl font-bold text-card-foreground">
              Todavía no tienes compras
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
              Cuando realices una compra, aparecerá aquí para que puedas
              consultar sus detalles y seguir su estado.
            </p>

            <Link
              href="/shop"
              className="mt-6 inline-flex rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Explorar productos
            </Link>
          </div>
        )}

        {/* HISTORIAL DE COMPRAS */}
        {!cargando && !error && pedidos.length > 0 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {pedidos.length}{" "}
                {pedidos.length === 1
                  ? "compra registrada"
                  : "compras registradas"}
              </p>
            </div>

            {pedidos.map((pedido) => (
              <article
                key={pedido.id}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:shadow-md"
              >
                <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-lg font-bold text-card-foreground">
                        Pedido #{pedido.id}
                      </h2>

                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${obtenerColorEstado(pedido.estado)}`}
                      >
                        {pedido.estado}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4" />
                        {formatearFecha(pedido.fechaPedido)}
                      </span>

                      <span className="flex items-center gap-2">
                        <ShoppingBag className="h-4 w-4" />
                        {pedido.detalles.length}{" "}
                        {pedido.detalles.length === 1
                          ? "producto"
                          : "productos"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-border pt-4 sm:border-0 sm:pt-0">
                    <div>
                      <p className="text-xs text-muted-foreground">Total</p>
                      <p className="text-xl font-bold text-card-foreground">
                        {formatearPrecio(pedido.total)}
                      </p>
                    </div>

                    <Link
                      href={`/mis-pedidos/${pedido.id}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm font-semibold text-secondary-foreground transition hover:opacity-80"
                    >
                      Ver detalles
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
