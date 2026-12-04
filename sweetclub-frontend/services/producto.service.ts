
import { apiFetch } from "@/lib/api";
import type { Producto } from "@/types/producto";


export async function obtenerProductos(): Promise<Producto[]> {
  return apiFetch<Producto[]>("/api/Productos");
}

export async function obtenerProductoPorId(
  id: number
): Promise<Producto> {
  return apiFetch<Producto>(`/api/Productos/${id}`);
}

export async function crearProducto(
  formulario: FormData
): Promise<void> {
  const respuesta = await fetch("/api/productos", {
    method: "POST",
    body: formulario,
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();

    throw new Error(
      mensaje || "No se pudo registrar el producto."
    );
  }
}

export async function actualizarProducto(
  id: number,
  datos: Pick<
    Producto,
    "nombre" | "descripcion" | "precio" | "stock" | "categoriaId"
  >
): Promise<void> {
  const respuesta = await fetch(`/api/productos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();

    throw new Error(
      mensaje || "No se pudo actualizar el producto."
    );
  }
}

export async function actualizarImagenProducto(
  id: number,
  formulario: FormData
): Promise<void> {
  const respuesta = await fetch(`/api/productos/${id}/imagen`, {
    method: "PUT",
    body: formulario,
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();

    throw new Error(
      mensaje || "No se pudo actualizar la imagen del producto."
    );
  }
}

export async function eliminarProducto(
  id: number
): Promise<void> {
  const respuesta = await fetch(`/api/productos/${id}`, {
    method: "DELETE",
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();

    throw new Error(
      mensaje || "No se pudo eliminar el producto."
    );
  }
}
