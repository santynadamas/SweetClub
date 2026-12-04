
import type {
  Carrito,
  AgregarProductoCarrito,
} from "@/types/carrito";

export async function obtenerCarrito(): Promise<Carrito> {
  const respuesta = await fetch("/api/carrito");

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();
    throw new Error(mensaje || "No se pudo obtener el carrito.");
  }

  return respuesta.json() as Promise<Carrito>;
}

export async function agregarProductoCarrito(
  datos: AgregarProductoCarrito
): Promise<void> {
  const respuesta = await fetch("/api/carrito", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();
    throw new Error(mensaje || "No se pudo agregar el producto al carrito.");
  }
}

export async function actualizarCantidadCarrito(
  productoId: number,
  cantidad: number
): Promise<void> {
  const respuesta = await fetch(
    `/api/carrito/productos/${productoId}?cantidad=${cantidad}`,
    { method: "PUT" }
  );

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();
    throw new Error(mensaje || "No se pudo actualizar la cantidad.");
  }
}

export async function eliminarProductoCarrito(
  productoId: number
): Promise<void> {
  const respuesta = await fetch(
    `/api/carrito/productos/${productoId}`,
    { method: "DELETE" }
  );

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();
    throw new Error(mensaje || "No se pudo eliminar el producto.");
  }
}

export async function vaciarCarrito(): Promise<void> {
  const respuesta = await fetch("/api/carrito", {
    method: "DELETE",
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();
    throw new Error(mensaje || "No se pudo vaciar el carrito.");
  }
}
