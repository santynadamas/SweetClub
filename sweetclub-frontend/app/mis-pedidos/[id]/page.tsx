
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  Package,
  CalendarDays,
  MapPin,
  Phone,
  User,
  LoaderCircle,
  ShoppingBag,
  XCircle,
} from "lucide-react";

import type { Pedido } from "@/types/pedido";
import {
  obtenerMiPedido,
  cancelarPedido,
} from "@/services/pedido.service";

function formatearPrecio(precio: number): string {
  return `${precio.toLocaleString("es-PY")} Gs.`;
}

function formatearFecha(fecha: string): string {
  return new Date(fecha).toLocaleDateString("es-PY", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function obtenerColorEstado(estado: string): string {
  switch (estado.toLowerCase()) {
    case "pendiente":
      return "border-amber-200 bg-amber-100 text-amber-800 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300";
    case "confirmado":
      return "border-blue-200 bg-blue-100 text-blue-800 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300";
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

function ContenidoDetallePedido() {
  const parametros = useParams<{ id: string }>();
  const id = Number(parametros.id);

  const [pedido, setPedido] = useState<Pedido | null>(null);
  const [cargando, setCargando] = useState(true);
  const [cancelando, setCancelando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarPedido() {
      if (!Number.isInteger(id) || id <= 0) {
        setError("El identificador del pedido no es válido.");
        setCargando(false);
        return;
      }

      try {
        const datos = await obtenerMiPedido(id);
        setPedido(datos);
      } catch (error: unknown) {
        setError(
          error instanceof Error
            ? error.message
            : "No se pudo cargar el pedido."
        );
      } finally {
        setCargando(false);
      }
    }

    void cargarPedido();
  }, [id]);

  async function manejarCancelar() {
    if (!pedido || cancelando) return;

    const confirmado = window.confirm(
      `¿Estás seguro de que deseas cancelar el pedido #${pedido.id}? Esta acción no se puede deshacer.`
    );

    if (!confirmado) return;

    try {
      setCancelando(true);

      await cancelarPedido(pedido.id);

      const pedidoActualizado = await obtenerMiPedido(pedido.id);
      setPedido(pedidoActualizado);

      toast("Pedido cancelado", {
        description: `Tu pedido #${pedido.id} fue cancelado correctamente.`,
        icon: <XCircle size={19} className="text-primary" />,
      });
    } catch (error: unknown) {
      const mensaje =
        error instanceof Error
          ? error.message
          : "No se pudo cancelar el pedido.";

      toast.error("No se pudo cancelar el pedido", {
        description: mensaje,
      });
    } finally {
      setCancelando(false);
    }
  }

  if (cargando) {
    return (
      <main className="min-h-screen bg-background px-4 py-20">
        <div className="flex flex-col items-center justify-center text-muted-foreground">
          <LoaderCircle className="mb-4 h-9 w-9 animate-spin" />
          <p>Cargando los detalles del pedido...</p>
        </div>
      </main>
    );
  }

  if (error || !pedido) {
    return (
      <main className="min-h-screen bg-background px-4 py-20 text-foreground">
        <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card p-8 text-center">
          <Package className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />
          <h1 className="text-xl font-bold text-card-foreground">
            No se pudo encontrar el pedido
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {error || "No encontramos la información de esta compra."}
          </p>
          <Link
            href="/mis-pedidos"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a mis pedidos
          </Link>
        </div>
      </main>
    );
  }

  const puedeCancelar = pedido.estado.toLowerCase() === "pendiente";

  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/mis-pedidos"
          className="mb-7 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a mis pedidos
        </Link>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-1 text-sm text-muted-foreground">
              Detalles de compra
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Pedido #{pedido.id}
            </h1>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className="h-4 w-4" />
              {formatearFecha(pedido.fechaPedido)}
            </p>
          </div>

          <span
            className={`w-fit rounded-full border px-4 py-2 text-sm font-semibold ${obtenerColorEstado(pedido.estado)}`}
          >
            {pedido.estado}
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary">
                  <ShoppingBag className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <h2 className="font-bold text-card-foreground">
                    Productos del pedido
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {pedido.detalles.length}{" "}
                    {pedido.detalles.length === 1 ? "producto" : "productos"}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-border">
                {pedido.detalles.map((detalle) => (
                  <div
                    key={detalle.id}
                    className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <h3 className="font-semibold text-card-foreground">
                        {detalle.nombreProducto}
                      </h3>

                      {detalle.categoriaNombre && (
                        <p className="mt-1 text-xs font-medium text-muted-foreground">
                          {detalle.categoriaNombre}
                        </p>
                      )}

                      <p className="mt-1 text-sm text-muted-foreground">
                        {formatearPrecio(detalle.precioUnitario)} ×{" "}
                        {detalle.cantidad}
                      </p>
                    </div>

                    <p className="font-bold text-card-foreground">
                      {formatearPrecio(detalle.subtotal)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border pt-5">
                <span className="font-semibold text-card-foreground">
                  Total del pedido
                </span>
                <span className="text-xl font-bold text-card-foreground">
                  {formatearPrecio(pedido.total)}
                </span>
              </div>
            </section>

            <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary">
                  <MapPin className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <h2 className="font-bold text-card-foreground">
                    Dirección de entrega
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Datos registrados al realizar la compra
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="font-semibold text-card-foreground">
                      {pedido.nombreDestinatario}
                    </p>
                    <p className="text-muted-foreground">Destinatario</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="text-card-foreground">
                      {pedido.calleEntrega} {pedido.numeroCasaEntrega}
                    </p>
                    <p className="text-muted-foreground">
                      {pedido.barrioEntrega}, {pedido.ciudadEntrega}
                    </p>
                    <p className="text-muted-foreground">
                      {pedido.departamentoEntrega}, {pedido.paisEntrega}
                    </p>
                    {pedido.referenciaEntrega && (
                      <p className="mt-1 text-muted-foreground">
                        Referencia: {pedido.referenciaEntrega}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="text-card-foreground">
                      {pedido.telefonoEntrega}
                    </p>
                    <p className="text-muted-foreground">
                      Teléfono de contacto
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <aside className="h-fit rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <h2 className="mb-5 font-bold text-card-foreground">
              Resumen del pedido
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">Número</span>
                <span className="font-semibold text-card-foreground">
                  #{pedido.id}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">Estado</span>
                <span className="font-semibold text-card-foreground">
                  {pedido.estado}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">Productos</span>
                <span className="font-semibold text-card-foreground">
                  {pedido.detalles.reduce(
                    (total, detalle) => total + detalle.cantidad,
                    0
                  )}
                </span>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-semibold text-card-foreground">
                    Total
                  </span>
                  <span className="text-xl font-bold text-card-foreground">
                    {formatearPrecio(pedido.total)}
                  </span>
                </div>
              </div>
            </div>

            {puedeCancelar && (
              <div className="mt-6 border-t border-border pt-5">
                <p className="mb-3 text-sm text-muted-foreground">
                  Si ya no deseas realizar esta compra, puedes cancelar el pedido.
                </p>

                <button
                  type="button"
                  onClick={manejarCancelar}
                  disabled={cancelando}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300 dark:hover:bg-red-950/70"
                >
                  {cancelando ? (
                    <>
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                      Cancelando pedido...
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4" />
                      Cancelar pedido
                    </>
                  )}
                </button>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}

export default function DetallePedidoPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-background px-4 py-20">
          <div className="flex flex-col items-center justify-center text-muted-foreground">
            <LoaderCircle className="mb-4 h-9 w-9 animate-spin" />
            <p>Cargando los detalles del pedido...</p>
          </div>
        </main>
      }
    >
      <ContenidoDetallePedido />
    </Suspense>
  );
}
