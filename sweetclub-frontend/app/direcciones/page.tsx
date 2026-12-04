
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Plus,
  Pencil,
  Trash2,
  Star,
  X,
  LoaderCircle,
  House,
  Phone,
} from "lucide-react";
import { toast } from "sonner";

import type {
  DireccionEntrega,
  CrearDireccionEntrega,
} from "@/types/direccion-entrega";

import {
  obtenerDirecciones,
  crearDireccion,
  actualizarDireccion,
  eliminarDireccion,
  establecerDireccionPrincipal,
} from "@/services/direccion-entrega.service";

const formularioInicial: CrearDireccionEntrega = {
  nombreDestinatario: "",
  pais: "Paraguay",
  departamento: "",
  ciudad: "",
  barrio: "",
  calle: "",
  numeroCasa: "",
  referencia: "",
  telefono: "",
};

const claseInput =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/15";

export default function PaginaDirecciones() {
  const [direcciones, setDirecciones] = useState<DireccionEntrega[]>([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [formularioAbierto, setFormularioAbierto] = useState(false);
  const [direccionEditando, setDireccionEditando] =
    useState<DireccionEntrega | null>(null);
  const [datos, setDatos] =
    useState<CrearDireccionEntrega>(formularioInicial);

  useEffect(() => {
    let activo = true;

    async function cargarDirecciones() {
      try {
        const resultado = await obtenerDirecciones();

        if (activo) {
          setDirecciones(resultado);
        }
      } catch {
        if (activo) {
          toast.error("No se pudieron cargar tus direcciones.");
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarDirecciones();

    return () => {
      activo = false;
    };
  }, []);

  function abrirFormulario(direccion?: DireccionEntrega) {
    if (direccion) {
      setDireccionEditando(direccion);
      setDatos({
        nombreDestinatario: direccion.nombreDestinatario,
        pais: direccion.pais,
        departamento: direccion.departamento,
        ciudad: direccion.ciudad,
        barrio: direccion.barrio,
        calle: direccion.calle,
        numeroCasa: direccion.numeroCasa,
        referencia: direccion.referencia ?? "",
        telefono: direccion.telefono,
      });
    } else {
      setDireccionEditando(null);
      setDatos(formularioInicial);
    }

    setFormularioAbierto(true);
  }

  function cerrarFormulario() {
    setFormularioAbierto(false);
    setDireccionEditando(null);
    setDatos(formularioInicial);
  }

  function actualizarCampo(
    campo: keyof CrearDireccionEntrega,
    valor: string
  ) {
    setDatos((actuales) => ({
      ...actuales,
      [campo]: valor,
    }));
  }

  async function manejarGuardado(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    setGuardando(true);

    const datosEnviar: CrearDireccionEntrega = {
      ...datos,
      nombreDestinatario: datos.nombreDestinatario.trim(),
      pais: datos.pais.trim(),
      departamento: datos.departamento.trim(),
      ciudad: datos.ciudad.trim(),
      barrio: datos.barrio.trim(),
      calle: datos.calle.trim(),
      numeroCasa: datos.numeroCasa.trim(),
      referencia: datos.referencia?.trim() || null,
      telefono: datos.telefono.trim(),
    };

    try {
      if (direccionEditando) {
        await actualizarDireccion(direccionEditando.id, datosEnviar);

        toast("Dirección actualizada", {
          description: "Los cambios se guardaron correctamente.",
          icon: <Pencil size={18} className="text-primary" />,
        });
      } else {
        await crearDireccion(datosEnviar);

        toast("¡Dirección agregada!", {
          description: "Tu nueva dirección ya está guardada.",
          icon: <MapPin size={18} className="text-primary" />,
        });
      }

      const resultado = await obtenerDirecciones();
      setDirecciones(resultado);
      cerrarFormulario();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "No se pudo guardar la dirección."
      );
    } finally {
      setGuardando(false);
    }
  }

  async function manejarEliminacion(direccion: DireccionEntrega) {
    const confirmar = window.confirm(
      `¿Querés eliminar la dirección de ${direccion.ciudad}?`
    );

    if (!confirmar) return;

    try {
      await eliminarDireccion(direccion.id);

      setDirecciones((actuales) =>
        actuales.filter((item) => item.id !== direccion.id)
      );

      toast("Dirección eliminada", {
        description: "La dirección se eliminó correctamente.",
        icon: <Trash2 size={18} className="text-primary" />,
      });
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "No se pudo eliminar la dirección."
      );
    }
  }

  async function manejarDireccionPrincipal(
    direccion: DireccionEntrega
  ) {
    try {
      await establecerDireccionPrincipal(direccion.id);

      const resultado = await obtenerDirecciones();
      setDirecciones(resultado);

      toast("Dirección principal actualizada", {
        description: "Esta será tu dirección principal.",
        icon: <Star size={18} className="text-primary" />,
      });
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "No se pudo actualizar la dirección principal."
      );
    }
  }

  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft size={17} />
          Volver a la tienda
        </Link>

        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              <MapPin size={17} />
              Mi cuenta
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Mis direcciones
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              Administrá tus direcciones de entrega para que tus pedidos
              lleguen al lugar correcto.
            </p>
          </div>

          {!formularioAbierto && (
            <button
              type="button"
              onClick={() => abrirFormulario()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              <Plus size={18} />
              Agregar dirección
            </button>
          )}
        </div>

        {formularioAbierto && (
          <section className="mb-8 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-card-foreground">
                  {direccionEditando
                    ? "Editar dirección"
                    : "Nueva dirección"}
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Completá los datos de entrega.
                </p>
              </div>

              <button
                type="button"
                onClick={cerrarFormulario}
                className="rounded-full p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                aria-label="Cerrar formulario"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={manejarGuardado} className="space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="nombreDestinatario"
                    className="mb-2 block text-sm font-semibold text-card-foreground"
                  >
                    Nombre del destinatario
                  </label>

                  <input
                    id="nombreDestinatario"
                    required
                    value={datos.nombreDestinatario}
                    onChange={(e) =>
                      actualizarCampo("nombreDestinatario", e.target.value)
                    }
                    placeholder="Ej. Juan Pérez"
                    className={claseInput}
                  />
                </div>

                <div>
                  <label
                    htmlFor="telefono"
                    className="mb-2 block text-sm font-semibold text-card-foreground"
                  >
                    Teléfono
                  </label>

                  <input
                    id="telefono"
                    required
                    type="tel"
                    value={datos.telefono}
                    onChange={(e) =>
                      actualizarCampo("telefono", e.target.value)
                    }
                    placeholder="Ej. 0981 123 456"
                    className={claseInput}
                  />
                </div>

                <div>
                  <label
                    htmlFor="pais"
                    className="mb-2 block text-sm font-semibold text-card-foreground"
                  >
                    País
                  </label>

                  <input
                    id="pais"
                    required
                    value={datos.pais}
                    onChange={(e) =>
                      actualizarCampo("pais", e.target.value)
                    }
                    className={claseInput}
                  />
                </div>

                <div>
                  <label
                    htmlFor="departamento"
                    className="mb-2 block text-sm font-semibold text-card-foreground"
                  >
                    Departamento
                  </label>

                  <input
                    id="departamento"
                    required
                    value={datos.departamento}
                    onChange={(e) =>
                      actualizarCampo("departamento", e.target.value)
                    }
                    placeholder="Ej. Itapúa"
                    className={claseInput}
                  />
                </div>

                <div>
                  <label
                    htmlFor="ciudad"
                    className="mb-2 block text-sm font-semibold text-card-foreground"
                  >
                    Ciudad
                  </label>

                  <input
                    id="ciudad"
                    required
                    value={datos.ciudad}
                    onChange={(e) =>
                      actualizarCampo("ciudad", e.target.value)
                    }
                    placeholder="Ej. Encarnación"
                    className={claseInput}
                  />
                </div>

                <div>
                  <label
                    htmlFor="barrio"
                    className="mb-2 block text-sm font-semibold text-card-foreground"
                  >
                    Barrio
                  </label>

                  <input
                    id="barrio"
                    required
                    value={datos.barrio}
                    onChange={(e) =>
                      actualizarCampo("barrio", e.target.value)
                    }
                    placeholder="Nombre del barrio"
                    className={claseInput}
                  />
                </div>

                <div>
                  <label
                    htmlFor="calle"
                    className="mb-2 block text-sm font-semibold text-card-foreground"
                  >
                    Calle
                  </label>

                  <input
                    id="calle"
                    required
                    value={datos.calle}
                    onChange={(e) =>
                      actualizarCampo("calle", e.target.value)
                    }
                    placeholder="Nombre de la calle"
                    className={claseInput}
                  />
                </div>

                <div>
                  <label
                    htmlFor="numeroCasa"
                    className="mb-2 block text-sm font-semibold text-card-foreground"
                  >
                    Número de casa
                  </label>

                  <input
                    id="numeroCasa"
                    required
                    value={datos.numeroCasa}
                    onChange={(e) =>
                      actualizarCampo("numeroCasa", e.target.value)
                    }
                    placeholder="Ej. 123"
                    className={claseInput}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="referencia"
                    className="mb-2 block text-sm font-semibold text-card-foreground"
                  >
                    Referencia{" "}
                    <span className="font-normal text-muted-foreground">
                      (opcional)
                    </span>
                  </label>

                  <textarea
                    id="referencia"
                    value={datos.referencia ?? ""}
                    onChange={(e) =>
                      actualizarCampo("referencia", e.target.value)
                    }
                    placeholder="Ej. Casa con portón negro, frente a la plaza..."
                    rows={3}
                    className={`${claseInput} resize-none`}
                  />
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={cerrarFormulario}
                  disabled={guardando}
                  className="rounded-xl border border-border px-5 py-3 text-sm font-semibold text-muted-foreground transition hover:bg-muted disabled:opacity-50"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  disabled={guardando}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {guardando && (
                    <LoaderCircle size={17} className="animate-spin" />
                  )}

                  {direccionEditando
                    ? "Guardar cambios"
                    : "Guardar dirección"}
                </button>
              </div>
            </form>
          </section>
        )}

        {cargando ? (
          <div className="flex min-h-60 flex-col items-center justify-center gap-3 text-muted-foreground">
            <LoaderCircle size={30} className="animate-spin" />
            <p className="text-sm">Cargando tus direcciones...</p>
          </div>
        ) : direcciones.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
              <House size={30} />
            </div>

            <h2 className="text-xl font-bold text-card-foreground">
              Todavía no tenés direcciones
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              Agregá tu primera dirección para tenerla lista cuando realices
              un pedido.
            </p>

            {!formularioAbierto && (
              <button
                type="button"
                onClick={() => abrirFormulario()}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                <Plus size={18} />
                Agregar mi primera dirección
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {direcciones.map((direccion) => (
              <article
                key={direccion.id}
                className="rounded-3xl border border-border bg-card p-5 shadow-sm transition hover:shadow-md sm:p-6"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
                      <House size={22} />
                    </div>

                    <div>
                      <h3 className="font-bold text-card-foreground">
                        {direccion.nombreDestinatario}
                      </h3>

                      <p className="mt-1 text-xs text-muted-foreground">
                        Dirección de entrega
                      </p>
                    </div>
                  </div>

                  {direccion.esPrincipal && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground">
                      <Star size={13} />
                      Principal
                    </span>
                  )}
                </div>

                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-primary"
                    />

                    <p>
                      {direccion.calle} {direccion.numeroCasa},{" "}
                      {direccion.barrio}, {direccion.ciudad},{" "}
                      {direccion.departamento}, {direccion.pais}
                    </p>
                  </div>

                  {direccion.referencia && (
                    <div className="flex items-start gap-2">
                      <MapPin
                        size={17}
                        className="mt-0.5 shrink-0 text-primary"
                      />
                      <p>{direccion.referencia}</p>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <Phone
                      size={16}
                      className="shrink-0 text-primary"
                    />
                    <p>{direccion.telefono}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-4">
                  {!direccion.esPrincipal && (
                    <button
                      type="button"
                      onClick={() =>
                        manejarDireccionPrincipal(direccion)
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-primary transition hover:bg-secondary"
                    >
                      <Star size={15} />
                      Hacer principal
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => abrirFormulario(direccion)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground"
                  >
                    <Pencil size={15} />
                    Editar
                  </button>

                  <button
                    type="button"
                    onClick={() => manejarEliminacion(direccion)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950/40"
                  >
                    <Trash2 size={15} />
                    Eliminar
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
