
import type {
  DireccionEntrega,
  CrearDireccionEntrega,
} from "@/types/direccion-entrega";

export async function obtenerDirecciones(): Promise<DireccionEntrega[]> {
  const respuesta = await fetch("/api/direcciones-entrega", {
    cache: "no-store",
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();
    throw new Error(mensaje || "No se pudieron obtener las direcciones.");
  }

  return respuesta.json() as Promise<DireccionEntrega[]>;
}

export async function obtenerDireccion(
  id: number
): Promise<DireccionEntrega> {
  const respuesta = await fetch(`/api/direcciones-entrega/${id}`);

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();
    throw new Error(mensaje || "No se pudo obtener la dirección.");
  }

  return respuesta.json() as Promise<DireccionEntrega>;
}

export async function crearDireccion(
  datos: CrearDireccionEntrega
): Promise<DireccionEntrega> {
  const respuesta = await fetch("/api/direcciones-entrega", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();
    throw new Error(mensaje || "No se pudo registrar la dirección.");
  }

  return respuesta.json() as Promise<DireccionEntrega>;
}

export async function actualizarDireccion(
  id: number,
  datos: CrearDireccionEntrega
): Promise<void> {
  const respuesta = await fetch(`/api/direcciones-entrega/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();
    throw new Error(mensaje || "No se pudo actualizar la dirección.");
  }
}

export async function eliminarDireccion(id: number): Promise<void> {
  const respuesta = await fetch(`/api/direcciones-entrega/${id}`, {
    method: "DELETE",
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();
    throw new Error(mensaje || "No se pudo eliminar la dirección.");
  }
}

export async function establecerDireccionPrincipal(
  id: number
): Promise<void> {
  const respuesta = await fetch(
    `/api/direcciones-entrega/${id}/principal`,
    {
      method: "PUT",
    }
  );

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();
    throw new Error(
      mensaje || "No se pudo establecer la dirección como principal."
    );
  }
}
