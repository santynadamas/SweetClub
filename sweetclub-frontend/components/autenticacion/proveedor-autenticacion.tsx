
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import type { ReactNode } from "react";

import {
  iniciarSesion as iniciarSesionServicio,
  obtenerSesion,
  cerrarSesion as cerrarSesionServicio,
  registrarUsuario as registrarUsuarioServicio,
} from "@/services/autenticacion.service";

import type { DatosInicioSesion, DatosRegistro } from "@/types/autenticacion";
import type { Usuario } from "@/types/usuario";

interface ContextoAutenticacion {
  usuario: Usuario | null;
  cargando: boolean;
  autenticado: boolean;
  esAdministrador: boolean;
  iniciarSesion: (datos: DatosInicioSesion) => Promise<void>;
  registrarUsuario: (datos: DatosRegistro) => Promise<void>;
  cerrarSesion: () => Promise<void>;
}

const AutenticacionContext =
  createContext<ContextoAutenticacion | undefined>(undefined);

export function ProveedorAutenticacion({
  children,
}: {
  children: ReactNode;
}) {
  const [usuario, establecerUsuario] = useState<Usuario | null>(null);
  const [cargando, establecerCargando] = useState(true);

  useEffect(() => {
    let componenteActivo = true;

    obtenerSesion()
      .then((usuarioActual) => {
        if (componenteActivo) {
          establecerUsuario(usuarioActual);
        }
      })
      .catch(() => {
        if (componenteActivo) {
          establecerUsuario(null);
        }
      })
      .finally(() => {
        if (componenteActivo) {
          establecerCargando(false);
        }
      });

    return () => {
      componenteActivo = false;
    };
  }, []);

  async function iniciarSesion(datos: DatosInicioSesion): Promise<void> {
    await iniciarSesionServicio(datos);

    const usuarioActual = await obtenerSesion();

    establecerUsuario(usuarioActual);
  }

  async function registrarUsuario(datos: DatosRegistro): Promise<void> {
  await registrarUsuarioServicio(datos);

  const usuarioActual = await obtenerSesion();

  if (!usuarioActual) {
    throw new Error("No se pudo recuperar la sesión después del registro.");
  }

  establecerUsuario(usuarioActual);
}

  async function cerrarSesion(): Promise<void> {
    await cerrarSesionServicio();

    establecerUsuario(null);
  }

  const valor: ContextoAutenticacion = {
    usuario,
    cargando,
    autenticado: usuario !== null,
    esAdministrador: usuario?.roles.includes("Admin") ?? false,
    iniciarSesion,
    registrarUsuario,
    cerrarSesion,
  };

  return (
    <AutenticacionContext.Provider value={valor}>
      {children}
    </AutenticacionContext.Provider>
  );
}

export function useAutenticacion(): ContextoAutenticacion {
  const contexto = useContext(AutenticacionContext);

  if (!contexto) {
    throw new Error(
      "useAutenticacion debe utilizarse dentro de ProveedorAutenticacion."
    );
  }

  return contexto;
}
