
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingBag, Eye, RefreshCw, Search } from "lucide-react";

import type { Pedido } from "@/types/pedido";
import { obtenerTodosLosPedidos } from "@/services/pedido-admin.service";

export default function PaginaPedidosAdmin() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    let activo = true;

    async function cargarPedidos() {
      try {
        const resultado = await obtenerTodosLosPedidos();

        if (activo) {
          setPedidos(resultado);
        }
      } catch (error) {
        if (activo) {
          setError(
            error instanceof Error
              ? error.message
              : "No se pudieron cargar los pedidos."
          );
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    void cargarPedidos();

    return () => {
      activo = false;
    };
  }, []);

  async function actualizarPedidos() {
    try {
      setCargando(true);
      setError("");

      const resultado = await obtenerTodosLosPedidos();
      setPedidos(resultado);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "No se pudieron cargar los pedidos."
      );
    } finally {
      setCargando(false);
    }
  }

  function obtenerColorEstado(estado: string): string {
    const colores: Record<string, string> = {
      Pendiente:
        "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900",
      Confirmado:
        "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-900",
      Preparando:
        "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-900",
      Enviado:
        "bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-900",
      Entregado:
        "bg-green-100 text-green-800 border-green-200 dark:bg-green-950/50 dark:text-green-300 dark:border-green-900",
      Cancelado:
        "bg-red-100 text-red-800 border-red-200 dark:bg-red-950/50 dark:text-red-300 dark:border-red-900",
    };

    return (
      colores[estado] ??
      "bg-muted text-muted-foreground border-border"
    );
  }

  function formatearFecha(fecha: string) {
    return new Date(fecha).toLocaleDateString("es-PY", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  }

  function formatearPrecio(precio: number) {
    return new Intl.NumberFormat("es-PY").format(precio) + " Gs.";
  }

  const pedidosFiltrados = pedidos.filter((pedido) => {
    const termino = busqueda.trim().toLowerCase();

    return (
      pedido.id.toString().includes(termino) ||
      pedido.estado.toLowerCase().includes(termino)
    );
  });

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-1 sm:space-y-8 sm:px-0">
      {/* ENCABEZADO */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.15em] text-primary sm:text-sm">
            GESTIÓN DE VENTAS
          </p>

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Pedidos
          </h1>

          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Consultá y gestioná los pedidos de tus clientes.
          </p>
        </div>

        <button
          type="button"
          onClick={actualizarPedidos}
          disabled={cargando}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-card-foreground transition-colors hover:bg-secondary disabled:opacity-50 sm:w-auto"
        >
          <RefreshCw
            size={17}
            className={cargando ? "animate-spin" : ""}
          />
          Actualizar
        </button>
      </section>

      {/* LISTADO DE PEDIDOS */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        {/* CABECERA */}
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6 sm:py-5">
          <div>
            <h2 className="text-sm font-bold text-card-foreground sm:text-base">
              Todos los pedidos
            </h2>

            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {pedidosFiltrados.length} de {pedidos.length} pedidos
            </p>
          </div>

          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
            <ShoppingBag size={20} />
          </div>
        </div>

        {/* BUSCADOR */}
        <div className="border-b border-border p-4 sm:p-6">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground sm:left-4"
            />

            <input
              type="text"
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
              placeholder="Buscar por número o estado..."
              className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring sm:h-12 sm:pl-11"
            />
          </div>
        </div>

        {/* CARGANDO */}
        {cargando ? (
          <div className="space-y-3 p-4 sm:p-6">
            {Array.from({ length: 4 }).map((_, indice) => (
              <div
                key={indice}
                className="h-20 animate-pulse rounded-xl bg-muted sm:h-16"
              />
            ))}
          </div>
        ) : error ? (
          /* ERROR */
          <div className="px-4 py-12 text-center sm:px-6">
            <p className="text-sm font-semibold text-red-600 dark:text-red-400">
              {error}
            </p>

            <button
              type="button"
              onClick={actualizarPedidos}
              className="mt-4 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:opacity-90"
            >
              Intentar nuevamente
            </button>
          </div>
        ) : pedidosFiltrados.length === 0 ? (
          /* SIN RESULTADOS */
          <div className="px-4 py-14 text-center sm:px-6 sm:py-16">
            <ShoppingBag
              size={36}
              className="mx-auto text-primary"
            />

            <h3 className="mt-4 text-sm font-bold text-card-foreground sm:text-base">
              {busqueda
                ? "No se encontraron pedidos"
                : "Todavía no hay pedidos"}
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-muted-foreground sm:text-sm">
              {busqueda
                ? "Probá con otro número de pedido o estado."
                : "Cuando tus clientes realicen compras, aparecerán aquí."}
            </p>
          </div>
        ) : (
          <>
            {/* VISTA MÓVIL */}
            <div className="divide-y divide-border md:hidden">
              {pedidosFiltrados.map((pedido) => (
                <article
                  key={pedido.id}
                  className="space-y-4 p-4 transition-colors hover:bg-muted/30"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                        Número de pedido
                      </p>

                      <p className="mt-1 text-lg font-extrabold text-card-foreground">
                        #{pedido.id}
                      </p>
                    </div>

                    <span
                      className={`inline-flex max-w-[130px] items-center justify-center rounded-full border px-3 py-1.5 text-[11px] font-bold ${obtenerColorEstado(pedido.estado)}`}
                    >
                      {pedido.estado}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">
                        Fecha
                      </p>

                      <p className="text-sm font-medium text-card-foreground">
                        {formatearFecha(pedido.fechaPedido)}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">
                        Total
                      </p>

                      <p className="mt-1 text-sm font-bold text-card-foreground">
                        {formatearPrecio(pedido.total)}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/administracion/pedidos/${pedido.id}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
                  >
                    <Eye size={16} />
                    Ver detalle
                  </Link>
                </article>
              ))}
            </div>

            {/* VISTA TABLET Y ESCRITORIO */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[650px] text-left">
                <thead>
                  <tr className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="px-6 py-4 font-bold">
                      Pedido
                    </th>

                    <th className="px-6 py-4 font-bold">
                      Fecha
                    </th>

                    <th className="px-6 py-4 font-bold">
                      Estado
                    </th>

                    <th className="px-6 py-4 font-bold">
                      Total
                    </th>

                    <th className="px-6 py-4 text-right font-bold">
                      Acción
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {pedidosFiltrados.map((pedido) => (
                    <tr
                      key={pedido.id}
                      className="border-b border-border last:border-0 transition-colors hover:bg-muted/50"
                    >
                      <td className="px-6 py-5 font-bold text-card-foreground">
                        #{pedido.id}
                      </td>

                      <td className="px-6 py-5 text-sm text-muted-foreground">
                        {formatearFecha(pedido.fechaPedido)}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${obtenerColorEstado(pedido.estado)}`}
                        >
                          {pedido.estado}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm font-bold text-card-foreground">
                        {formatearPrecio(pedido.total)}
                      </td>

                      <td className="px-6 py-5 text-right">
                        <Link
                          href={`/administracion/pedidos/${pedido.id}`}
                          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-secondary hover:text-secondary-foreground"
                        >
                          <Eye size={17} />
                          Ver detalle
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
