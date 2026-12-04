
import type {
  DatosInicioSesion,
  DatosRegistro,
  RespuestaAutenticacion,
} from "@/types/autenticacion";

import type { Usuario } from "@/types/usuario";

export interface DatosCambiarContrasena {
  contrasenaActual: string;
  contrasenaNueva: string;
  confirmarContrasenaNueva: string;
}

export async function iniciarSesion(
  datos: DatosInicioSesion
): Promise<RespuestaAutenticacion> {
  const respuesta = await fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  const resultado: RespuestaAutenticacion =
    await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.mensaje || "Error al iniciar sesión");
  }

  return resultado;
}

export async function obtenerSesion(): Promise<Usuario | null> {
  const respuesta = await fetch("/api/auth/me", {
    method: "GET",
    cache: "no-store",
  });

  if (respuesta.status === 401) {
    return null;
  }

  if (!respuesta.ok) {
    throw new Error("No se pudo obtener la sesión del usuario.");
  }

  return respuesta.json() as Promise<Usuario>;
}

export async function cerrarSesion(): Promise<void> {
  const respuesta = await fetch("/api/auth/logout", {
    method: "POST",
  });

  if (!respuesta.ok) {
    throw new Error("No se pudo cerrar la sesión.");
  }
}

export async function registrarUsuario(
  datos: DatosRegistro
): Promise<RespuestaAutenticacion> {
  const respuesta = await fetch("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  const resultado: RespuestaAutenticacion =
    await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      resultado.mensaje || "No se pudo registrar el usuario."
    );
  }

  return resultado;
}

export async function cambiarContrasena(
  datos: DatosCambiarContrasena
): Promise<void> {
  const respuesta = await fetch("/api/auth/cambiar-contrasena", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  if (!respuesta.ok) {
    const resultado: { mensaje?: string } = await respuesta.json();

    throw new Error(
      resultado.mensaje || "No se pudo cambiar la contraseña."
    );
  }
}
