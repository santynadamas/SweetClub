
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";

import { useAutenticacion } from "@/components/autenticacion/proveedor-autenticacion";

export default function RegistrarsePage() {
  const router = useRouter();
  const { registrarUsuario } = useAutenticacion();

  const [nombreCompleto, establecerNombreCompleto] = useState("");
  const [email, establecerEmail] = useState("");
  const [password, establecerPassword] = useState("");
  const [mostrarPassword, establecerMostrarPassword] = useState(false);
  const [enviando, establecerEnviando] = useState(false);

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    establecerEnviando(true);

    try {
      await registrarUsuario({
        nombreCompleto: nombreCompleto.trim(),
        email: email.trim(),
        password,
      });

      toast.success("¡Tu cuenta fue creada!", {
        description: "Te damos la bienvenida a SweetClub.",
      });

      router.push("/");
      router.refresh();
    } catch (error) {
      toast.error("No se pudo crear la cuenta", {
        description:
          error instanceof Error
            ? error.message
            : "Verificá los datos e intentá nuevamente.",
      });
    } finally {
      establecerEnviando(false);
    }
  }

  const claseInput =
    "h-12 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/15 disabled:opacity-50";

  return (
    <section className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-background px-6 py-12 text-foreground">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={16} />
          Volver al inicio
        </Link>

        <div className="mb-8 text-center">
          <Link
            href="/"
            className="text-3xl font-extrabold tracking-tight text-foreground"
          >
            Sweet<span className="text-primary">Club.</span>
          </Link>

          <h1 className="mt-8 text-3xl font-bold tracking-tight text-foreground">
            Creá tu cuenta
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Unite a SweetClub y disfrutá de nuestros sabores.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          <form onSubmit={manejarEnvio} className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="nombreCompleto"
                className="text-sm font-semibold text-card-foreground"
              >
                Nombre completo
              </label>

              <div className="relative">
                <UserRound
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-primary"
                />

                <input
                  id="nombreCompleto"
                  type="text"
                  autoComplete="name"
                  placeholder="Tu nombre completo"
                  value={nombreCompleto}
                  onChange={(evento) =>
                    establecerNombreCompleto(evento.target.value)
                  }
                  maxLength={150}
                  required
                  disabled={enviando}
                  className={claseInput}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-semibold text-card-foreground"
              >
                Correo electrónico
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-primary"
                />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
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
                className="text-sm font-semibold text-card-foreground"
              >
                Contraseña
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-primary"
                />

                <input
                  id="password"
                  type={mostrarPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Mínimo 8 caracteres"
                  value={password}
                  onChange={(evento) =>
                    establecerPassword(evento.target.value)
                  }
                  minLength={8}
                  required
                  disabled={enviando}
                  className={`${claseInput} pr-12`}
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
                >
                  {mostrarPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              <p className="text-xs text-muted-foreground">
                La contraseña debe tener al menos 8 caracteres.
              </p>
            </div>

            <button
              type="submit"
              disabled={enviando}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {enviando && (
                <LoaderCircle size={18} className="animate-spin" />
              )}

              {enviando ? "Creando cuenta..." : "Crear cuenta"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          ¿Ya tenés una cuenta?{" "}
          <Link
            href="/iniciar-sesion"
            className="font-semibold text-primary transition-colors hover:text-foreground hover:underline"
          >
            Iniciá sesión
          </Link>
        </p>
      </div>
    </section>
  );
}
