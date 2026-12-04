
import { apiFetch } from "@/lib/api";
import type { Categoria } from "@/types/categoria";

export async function obtenerCategorias(): Promise<Categoria[]> {
  return apiFetch<Categoria[]>("/api/Categorias");
}

export async function crearCategoria(
  datos: Pick<Categoria, "nombre" | "descripcion">
): Promise<void> {
  const respuesta = await fetch("/api/categorias", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();
    throw new Error(mensaje || "No se pudo crear la categoría.");
  }
}

export async function actualizarCategoria(
  id: number,
  datos: Pick<Categoria, "nombre" | "descripcion">
): Promise<void> {
  const respuesta = await fetch(`/api/categorias/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();
    throw new Error(mensaje || "No se pudo actualizar la categoría.");
  }
}

export async function eliminarCategoria(id: number): Promise<void> {
  const respuesta = await fetch(`/api/categorias/${id}`, {
    method: "DELETE",
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();
    throw new Error(mensaje || "No se pudo eliminar la categoría.");
  }
}
