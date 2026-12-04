
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LoaderCircle,
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";

import { useAutenticacion } from "@/components/autenticacion/proveedor-autenticacion";

export default function IniciarSesionPage() {
  const router = useRouter();
  const { iniciarSesion } = useAutenticacion();

  const [email, establecerEmail] = useState("");
  const [password, establecerPassword] = useState("");
  const [mostrarPassword, establecerMostrarPassword] = useState(false);
  const [enviando, establecerEnviando] = useState(false);

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    establecerEnviando(true);

    try {
      await iniciarSesion({
        email,
        password,
      });

      toast.success("¡Bienvenido a SweetClub!", {
        description: "Iniciaste sesión correctamente.",
      });

      router.push("/");
      router.refresh();
    } catch (error) {
      toast.error("No se pudo iniciar sesión", {
        description:
          error instanceof Error
            ? error.message
            : "Verificá tu correo y contraseña.",
      });
    } finally {
      establecerEnviando(false);
    }
  }

  const claseInput =
    "h-12 w-full rounded-xl border border-input bg-background pl-11 pr-12 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/15 disabled:opacity-50";

  return (
    <section className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-background px-5 py-12 text-foreground sm:px-6">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft size={17} />
          Volver a la tienda
        </Link>

        <div className="mb-9 text-center">
          <Link
            href="/"
            className="text-3xl font-extrabold tracking-tight text-foreground"
          >
            Sweet<span className="text-primary">Club.</span>
          </Link>

          <div className="mt-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              ¡Qué bueno verte!
            </h1>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Iniciá sesión para continuar disfrutando de SweetClub.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <form onSubmit={manejarEnvio} className="space-y-6">
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-card-foreground"
              >
                Correo electrónico
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary"
                />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(evento) => establecerEmail(evento.target.value)}
                  required
                  disabled={enviando}
                  className={claseInput}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-card-foreground"
              >
                Contraseña
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary"
                />

                <input
                  id="password"
                  type={mostrarPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Tu contraseña"
                  value={password}
                  onChange={(evento) => establecerPassword(evento.target.value)}
                  required
                  disabled={enviando}
                  className={claseInput}
                />

                <button
                  type="button"
                  onClick={() =>
                    establecerMostrarPassword(!mostrarPassword)
                  }
                  disabled={enviando}
                  aria-label={
                    mostrarPassword
                      ? "Ocultar contraseña"
                      : "Mostrar contraseña"
                  }
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                >
                  {mostrarPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={enviando}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {enviando && (
                <LoaderCircle size={18} className="animate-spin" />
              )}

              {enviando ? "Iniciando sesión..." : "Iniciar sesión"}
            </button>
          </form>
        </div>

        <p className="mt-7 text-center text-sm text-muted-foreground">
          ¿Todavía no tenés una cuenta?{" "}
          <Link
            href="/registrarse"
            className="font-semibold text-primary transition hover:text-foreground hover:underline"
          >
            Registrate
          </Link>
        </p>
      </div>
    </section>
  );
}
