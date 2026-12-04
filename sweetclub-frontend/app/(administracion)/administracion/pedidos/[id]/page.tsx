
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Package,
  MapPin,
  ShoppingBag,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

import type { Pedido } from "@/types/pedido";
import {
  obtenerPedidoAdmin,
  actualizarEstadoPedido,
} from "@/services/pedido-admin.service";

interface PropiedadesPagina {
  params: Promise<{
    id: string;
  }>;
}

export default function PaginaDetallePedidoAdmin({
  params,
}: PropiedadesPagina) {
  const [pedido, setPedido] = useState<Pedido | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [actualizandoEstado, setActualizandoEstado] = useState(false);
  const [nuevoEstado, setNuevoEstado] = useState("");

  useEffect(() => {
    let activo = true;

    async function cargarPedido() {
      try {
        const { id } = await params;
        const numeroId = Number(id);

        if (!Number.isInteger(numeroId) || numeroId <= 0) {
          throw new Error("El número de pedido no es válido.");
        }

        const resultado = await obtenerPedidoAdmin(numeroId);

        if (activo) {
          setPedido(resultado);
        }
      } catch (error) {
        if (activo) {
          setError(
            error instanceof Error
              ? error.message
              : "No se pudo cargar el pedido."
          );
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    void cargarPedido();

    return () => {
      activo = false;
    };
  }, [params]);

  function obtenerEstadosSiguientes(estado: string): string[] {
    const transiciones: Record<string, string[]> = {
      Pendiente: ["Confirmado", "Cancelado"],
      Confirmado: ["Preparando", "Cancelado"],
      Preparando: ["Enviado"],
      Enviado: ["Entregado"],
    };

    return transiciones[estado] ?? [];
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

    return colores[estado] ?? "bg-muted text-muted-foreground border-border";
  }

  async function cambiarEstadoPedido() {
    if (!pedido || !nuevoEstado) return;

    try {
      setActualizandoEstado(true);

      await actualizarEstadoPedido(pedido.id, nuevoEstado);

      setPedido({
        ...pedido,
        estado: nuevoEstado,
      });

      setNuevoEstado("");

      toast.success("Estado del pedido actualizado.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "No se pudo actualizar el estado."
      );
    } finally {
      setActualizandoEstado(false);
    }
  }

  function formatearPrecio(precio: number) {
    return new Intl.NumberFormat("es-PY").format(precio) + " Gs.";
  }

  function formatearFecha(fecha: string) {
    return new Date(fecha).toLocaleString("es-PY", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  if (cargando) {
    return (
      <div className="py-20 text-center text-muted-foreground">
        Cargando pedido...
      </div>
    );
  }

  if (error || !pedido) {
    return (
      <div className="py-20 text-center">
        <p className="font-semibold text-red-600 dark:text-red-400">
          {error || "No se encontró el pedido."}
        </p>

        <Link
          href="/administracion/pedidos"
          className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:text-foreground"
        >
          <ArrowLeft size={17} />
          Volver a pedidos
        </Link>
      </div>
    );
  }

  const estadosSiguientes = obtenerEstadosSiguientes(pedido.estado);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <Link
        href="/administracion/pedidos"
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-foreground"
      >
        <ArrowLeft size={17} />
        Volver a pedidos
      </Link>

      <section>
        <p className="text-sm font-semibold text-primary">
          GESTIÓN DE VENTAS
        </p>

        <h1 className="mt-2 text-3xl font-extrabold text-foreground">
          Pedido #{pedido.id}
        </h1>

        <p className="mt-2 text-muted-foreground">
          Realizado el {formatearFecha(pedido.fechaPedido)}
        </p>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center gap-3">
          <Package className="text-primary" size={22} />
          <h2 className="font-bold text-card-foreground">
            Estado del pedido
          </h2>
        </div>

        <span
          className={`mt-4 inline-flex rounded-full border px-4 py-2 text-sm font-bold ${obtenerColorEstado(pedido.estado)}`}
        >
          {pedido.estado}
        </span>

        {estadosSiguientes.length > 0 ? (
          <div className="mt-6 border-t border-border pt-5">
            <label
              htmlFor="nuevoEstado"
              className="mb-2 block text-sm font-semibold text-foreground"
            >
              Actualizar estado
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <select
                id="nuevoEstado"
                value={nuevoEstado}
                onChange={(evento) => setNuevoEstado(evento.target.value)}
                disabled={actualizandoEstado}
                className="min-h-12 flex-1 rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none focus:border-ring disabled:opacity-50"
              >
                <option value="">Seleccioná un estado</option>

                {estadosSiguientes.map((estado) => (
                  <option key={estado} value={estado}>
                    {estado}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={cambiarEstadoPedido}
                disabled={!nuevoEstado || actualizandoEstado}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RefreshCw
                  size={17}
                  className={actualizandoEstado ? "animate-spin" : ""}
                />
                {actualizandoEstado ? "Actualizando..." : "Guardar estado"}
              </button>
            </div>
          </div>
        ) : (
          <p className="mt-5 border-t border-border pt-5 text-sm text-muted-foreground">
            Este pedido ya tiene un estado final y no admite más cambios.
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-border bg-card">
        <div className="flex items-center gap-3 border-b border-border p-6">
          <ShoppingBag className="text-primary" size={22} />
          <h2 className="font-bold text-card-foreground">
            Productos del pedido
          </h2>
        </div>

        <div className="divide-y divide-border px-6">
          {pedido.detalles.map((detalle) => (
            <div
              key={detalle.id}
              className="flex flex-wrap items-center justify-between gap-4 py-5"
            >
              <div>
                <h3 className="font-bold text-card-foreground">
                  {detalle.nombreProducto}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  {detalle.cantidad} × {formatearPrecio(detalle.precioUnitario)}
                </p>
              </div>

              <p className="font-bold text-card-foreground">
                {formatearPrecio(detalle.subtotal)}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-muted/50 px-6 py-5">
          <span className="font-bold text-card-foreground">
            Total del pedido
          </span>

          <span className="text-xl font-extrabold text-card-foreground">
            {formatearPrecio(pedido.total)}
          </span>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6">
        <div className="mb-5 flex items-center gap-3">
          <MapPin className="text-primary" size={22} />
          <h2 className="font-bold text-card-foreground">
            Información de entrega
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">Destinatario</p>
            <p className="mt-1 font-semibold text-card-foreground">
              {pedido.nombreDestinatario}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Teléfono</p>
            <p className="mt-1 font-semibold text-card-foreground">
              {pedido.telefonoEntrega}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">País</p>
            <p className="mt-1 font-semibold text-card-foreground">
              {pedido.paisEntrega}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Departamento</p>
            <p className="mt-1 font-semibold text-card-foreground">
              {pedido.departamentoEntrega}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Ciudad</p>
            <p className="mt-1 font-semibold text-card-foreground">
              {pedido.ciudadEntrega}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Barrio</p>
            <p className="mt-1 font-semibold text-card-foreground">
              {pedido.barrioEntrega}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Dirección</p>
            <p className="mt-1 font-semibold text-card-foreground">
              {pedido.calleEntrega} {pedido.numeroCasaEntrega}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Referencia</p>
            <p className="mt-1 font-semibold text-card-foreground">
              {pedido.referenciaEntrega || "Sin referencia"}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
