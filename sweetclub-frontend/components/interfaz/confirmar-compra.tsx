
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  CheckCircle2,
  LoaderCircle,
  PackageCheck,
} from "lucide-react";
import { toast } from "sonner";

import type { DireccionEntrega } from "@/types/direccion-entrega";
import type { Pedido } from "@/types/pedido";

import { obtenerDirecciones } from "@/services/direccion-entrega.service";
import { confirmarCompra } from "@/services/pedido.service";

export function ConfirmarCompraCliente() {
  const [direcciones, setDirecciones] = useState<DireccionEntrega[]>([]);
  const [direccionSeleccionada, setDireccionSeleccionada] =
    useState<number | null>(null);
  const [cargando, setCargando] = useState(true);
  const [procesando, setProcesando] = useState(false);
  const [pedido, setPedido] = useState<Pedido | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let activo = true;

    obtenerDirecciones()
      .then((datos) => {
        if (!activo) return;

        setDirecciones(datos);

        const principal = datos.find((direccion) => direccion.esPrincipal);
        setDireccionSeleccionada(principal?.id ?? datos[0]?.id ?? null);
      })
      .catch((error: unknown) => {
        if (!activo) return;

        setError(
          error instanceof Error
            ? error.message
            : "No se pudieron cargar tus direcciones."
        );
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, []);

  async function manejarConfirmacion() {
    if (!direccionSeleccionada) {
      toast.error("Selecciona una dirección", {
        description: "Necesitas elegir dónde recibir tu pedido.",
      });
      return;
    }

    try {
      setProcesando(true);
      setError("");

      const nuevoPedido = await confirmarCompra({
        direccionEntregaId: direccionSeleccionada,
      });

      setPedido(nuevoPedido);

      toast("¡Compra confirmada!", {
        description: `Tu pedido #${nuevoPedido.id} se registró correctamente.`,
        icon: <CheckCircle2 size={19} className="text-primary" />,
      });
    } catch (error: unknown) {
      const mensaje =
        error instanceof Error
          ? error.message
          : "No se pudo confirmar tu compra.";

      setError(mensaje);

      toast.error("No se pudo confirmar la compra", {
        description: mensaje,
      });
    } finally {
      setProcesando(false);
    }
  }

  if (cargando) {
    return (
      <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
        <LoaderCircle size={18} className="animate-spin" />
        Cargando tus direcciones...
      </div>
    );
  }

  if (pedido) {
    return (
      <div className="space-y-5">
        <div className="text-center">
          <PackageCheck size={42} className="mx-auto text-primary" />

          <h3 className="mt-3 text-xl font-extrabold text-card-foreground">
            ¡Pedido confirmado!
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Tu pedido #{pedido.id} se registró correctamente.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-background p-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Estado</span>
            <span className="font-semibold text-foreground">
              {pedido.estado}
            </span>
          </div>

          <div className="mt-3 flex justify-between text-sm">
            <span className="text-muted-foreground">Fecha</span>
            <span className="font-semibold text-foreground">
              {new Date(pedido.fechaPedido).toLocaleDateString("es-PY")}
            </span>
          </div>

          <div className="mt-3 flex justify-between border-t border-border pt-3">
            <span className="font-semibold text-foreground">Total</span>
            <span className="font-extrabold text-primary">
              {pedido.total.toLocaleString("es-PY")} Gs.
            </span>
          </div>
        </div>

        <div>
          <h4 className="mb-3 font-bold text-card-foreground">
            Productos del pedido
          </h4>

          <div className="space-y-3">
            {pedido.detalles.map((detalle) => (
              <div
                key={detalle.id}
                className="flex justify-between gap-3 text-sm"
              >
                <div>
                  <p className="font-semibold text-foreground">
                    {detalle.nombreProducto}
                  </p>
                  <p className="text-muted-foreground">
                    Cantidad: {detalle.cantidad}
                  </p>
                </div>

                <p className="shrink-0 font-semibold text-primary">
                  {detalle.subtotal.toLocaleString("es-PY")} Gs.
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border p-4">
          <h4 className="mb-2 flex items-center gap-2 font-bold text-card-foreground">
            <MapPin size={17} />
            Dirección de entrega
          </h4>

          <p className="text-sm font-semibold text-foreground">
            {pedido.nombreDestinatario}
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            {pedido.calleEntrega} {pedido.numeroCasaEntrega},{" "}
            {pedido.barrioEntrega}, {pedido.ciudadEntrega},{" "}
            {pedido.departamentoEntrega}
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            Teléfono: {pedido.telefonoEntrega}
          </p>
        </div>

        <Link
          href="/"
          className="block w-full rounded-full bg-primary px-6 py-3 text-center font-semibold text-primary-foreground transition-colors hover:opacity-90"
        >
          Volver a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-card-foreground">
          Dirección de entrega
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Selecciona dónde quieres recibir tu pedido.
        </p>
      </div>

      {direcciones.length === 0 ? (
        <div className="rounded-2xl border border-border bg-background p-5 text-center">
          <MapPin size={30} className="mx-auto text-primary" />

          <p className="mt-3 font-semibold text-card-foreground">
            Todavía no tienes direcciones
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            Agrega una dirección antes de continuar con tu compra.
          </p>

          <Link
            href="/direcciones"
            className="mt-4 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
          >
            Agregar dirección
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {direcciones.map((direccion) => (
              <label
                key={direccion.id}
                className={`block cursor-pointer rounded-2xl border p-4 transition-colors ${
                  direccionSeleccionada === direccion.id
                    ? "border-primary bg-accent"
                    : "border-border bg-background hover:border-primary"
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="direccionEntrega"
                    value={direccion.id}
                    checked={direccionSeleccionada === direccion.id}
                    onChange={() => setDireccionSeleccionada(direccion.id)}
                    className="mt-1 accent-primary"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-foreground">
                        {direccion.nombreDestinatario}
                      </span>

                      {direccion.esPrincipal && (
                        <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
                          Principal
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm text-muted-foreground">
                      {direccion.calle} {direccion.numeroCasa},{" "}
                      {direccion.barrio}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      {direccion.ciudad}, {direccion.departamento},{" "}
                      {direccion.pais}
                    </p>

                    <p className="mt-1 text-sm text-muted-foreground">
                      Teléfono: {direccion.telefono}
                    </p>
                  </div>
                </div>
              </label>
            ))}
          </div>

          <Link
            href="/direcciones"
            className="inline-flex text-sm font-semibold text-primary underline underline-offset-4 hover:opacity-80"
          >
            Administrar mis direcciones
          </Link>

          <button
            type="button"
            onClick={manejarConfirmacion}
            disabled={procesando || direccionSeleccionada === null}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {procesando ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Confirmando compra...
              </>
            ) : (
              "Confirmar compra"
            )}
          </button>
        </>
      )}

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
