
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  UserRound,
  LockKeyhole,
  MapPin,
  Package,
  LoaderCircle,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";

import type { Usuario } from "@/types/usuario";
import {
  obtenerSesion,
  cambiarContrasena,
} from "@/services/autenticacion.service";

export default function PaginaPerfil() {
  const router = useRouter();

  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [mostrarFormularioContrasena, setMostrarFormularioContrasena] =
    useState(false);

  const [contrasenaActual, setContrasenaActual] = useState("");
  const [contrasenaNueva, setContrasenaNueva] = useState("");
  const [confirmarContrasena, setConfirmarContrasena] = useState("");

  useEffect(() => {
    let activo = true;

    async function cargarPerfil() {
      try {
        const resultado = await obtenerSesion();

        if (!activo) return;

        if (!resultado) {
          router.replace("/iniciar-sesion");
          return;
        }

        setUsuario(resultado);
      } catch {
        if (activo) {
          toast.error("No se pudo cargar tu información.");
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarPerfil();

    return () => {
      activo = false;
    };
  }, [router]);

  function cerrarFormularioContrasena() {
    setMostrarFormularioContrasena(false);
    setContrasenaActual("");
    setContrasenaNueva("");
    setConfirmarContrasena("");
  }

  async function manejarCambioContrasena(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (contrasenaNueva !== confirmarContrasena) {
      toast.error("Las contraseñas nuevas no coinciden.");
      return;
    }

    if (contrasenaNueva.length < 8) {
      toast.error("La nueva contraseña debe tener al menos 8 caracteres.");
      return;
    }

    setGuardando(true);

    try {
      await cambiarContrasena({
        contrasenaActual,
        contrasenaNueva,
        confirmarContrasenaNueva: confirmarContrasena,
      });

      toast.success("¡Contraseña actualizada correctamente!");
      cerrarFormularioContrasena();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "No se pudo cambiar la contraseña."
      );
    } finally {
      setGuardando(false);
    }
  }

  const claseInput =
    "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-ring disabled:cursor-not-allowed disabled:opacity-60";

  if (cargando) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        <div className="flex flex-col items-center gap-3">
          <LoaderCircle size={30} className="animate-spin" />
          <p className="text-sm">Cargando tu perfil...</p>
        </div>
      </main>
    );
  }

  if (!usuario) return null;

  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft size={17} />
          Volver a la tienda
        </Link>

        <header className="mb-12">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            <UserRound size={17} />
            Mi cuenta
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Mi perfil
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            Consultá tu información personal y administrá la seguridad de tu
            cuenta.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3">
          {/* Información personal */}
          <section className="border-b border-border py-8 lg:border-b-0 lg:border-r lg:py-0 lg:pr-8">
            <div className="mb-6 flex items-center gap-3">
              <UserRound size={21} className="text-primary" />
              <h2 className="text-lg font-bold">
                Información personal
              </h2>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-muted-foreground">
                  Nombre completo
                </label>

                <input
                  value={usuario.nombreCompleto}
                  readOnly
                  className={`${claseInput} cursor-not-allowed opacity-75`}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-muted-foreground">
                  Correo electrónico
                </label>

                <input
                  value={usuario.email}
                  readOnly
                  className={`${claseInput} cursor-not-allowed opacity-75`}
                />
              </div>

              <div className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
                <ShieldCheck
                  size={16}
                  className="mt-0.5 shrink-0 text-primary"
                />
                Tu información personal no se puede modificar desde esta
                sección.
              </div>
            </div>
          </section>

          {/* Accesos rápidos */}
          <section className="border-b border-border py-8 lg:border-b-0 lg:border-r lg:px-8 lg:py-0">
            <h2 className="mb-6 text-lg font-bold">
              Accesos rápidos
            </h2>

            <div className="space-y-6">
              <Link
                href="/direcciones"
                className="flex items-center justify-between gap-3 transition hover:text-primary"
              >
                <div className="flex items-center gap-3">
                  <MapPin
                    size={21}
                    className="shrink-0 text-primary"
                  />

                  <div>
                    <p className="text-sm font-semibold">
                      Mis direcciones
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      Administrá tus direcciones de entrega
                    </p>
                  </div>
                </div>

                <ChevronRight
                  size={19}
                  className="shrink-0 text-primary"
                />
              </Link>

              <Link
                href="/mis-pedidos"
                className="flex items-center justify-between gap-3 transition hover:text-primary"
              >
                <div className="flex items-center gap-3">
                  <Package
                    size={21}
                    className="shrink-0 text-primary"
                  />

                  <div>
                    <p className="text-sm font-semibold">
                      Mis pedidos
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      Consultá el estado de tus compras
                    </p>
                  </div>
                </div>

                <ChevronRight
                  size={19}
                  className="shrink-0 text-primary"
                />
              </Link>
            </div>
          </section>

          {/* Seguridad de la cuenta */}
          <section className="py-8 lg:py-0 lg:pl-8">
            <div className="mb-6 flex items-center gap-3">
              <LockKeyhole size={21} className="text-primary" />

              <div>
                <h2 className="text-lg font-bold">
                  Seguridad de la cuenta
                </h2>

                <p className="mt-1 text-xs text-muted-foreground">
                  Administrá la seguridad de tu cuenta
                </p>
              </div>
            </div>

            {!mostrarFormularioContrasena ? (
              <div>
                <p className="mb-5 text-sm leading-6 text-muted-foreground">
                  Podés actualizar tu contraseña cuando lo necesites para
                  mantener segura tu cuenta.
                </p>

                <button
                  type="button"
                  onClick={() => setMostrarFormularioContrasena(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  <LockKeyhole size={17} />
                  Cambiar contraseña
                </button>
              </div>
            ) : (
              <form
                onSubmit={manejarCambioContrasena}
                className="space-y-5"
              >
                <div>
                  <label
                    htmlFor="contrasenaActual"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Contraseña actual
                  </label>

                  <input
                    id="contrasenaActual"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={contrasenaActual}
                    onChange={(evento) =>
                      setContrasenaActual(evento.target.value)
                    }
                    placeholder="Ingresá tu contraseña actual"
                    className={claseInput}
                    disabled={guardando}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contrasenaNueva"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Nueva contraseña
                  </label>

                  <input
                    id="contrasenaNueva"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={contrasenaNueva}
                    onChange={(evento) =>
                      setContrasenaNueva(evento.target.value)
                    }
                    placeholder="Mínimo 8 caracteres"
                    className={claseInput}
                    disabled={guardando}
                  />
                </div>

                <div>
                  <label
                    htmlFor="confirmarContrasena"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Confirmar nueva contraseña
                  </label>

                  <input
                    id="confirmarContrasena"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={confirmarContrasena}
                    onChange={(evento) =>
                      setConfirmarContrasena(evento.target.value)
                    }
                    placeholder="Repetí tu nueva contraseña"
                    className={claseInput}
                    disabled={guardando}
                  />
                </div>

                <p className="text-xs leading-5 text-muted-foreground">
                  La contraseña nueva debe tener al menos 8 caracteres.
                  Necesitarás ingresar tu contraseña actual para confirmar
                  el cambio.
                </p>

                <div className="flex flex-col gap-3">
                  <button
                    type="submit"
                    disabled={guardando}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {guardando && (
                      <LoaderCircle
                        size={17}
                        className="animate-spin"
                      />
                    )}

                    {guardando
                      ? "Actualizando..."
                      : "Guardar contraseña"}
                  </button>

                  <button
                    type="button"
                    onClick={cerrarFormularioContrasena}
                    disabled={guardando}
                    className="w-full rounded-xl border border-border px-5 py-3 text-sm font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:opacity-50"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
