
import type { Pedido } from "@/types/pedido";

export async function obtenerTodosLosPedidos(): Promise<Pedido[]> {
  const respuesta = await fetch("/api/administracion/pedidos", {
    cache: "no-store",
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();

    throw new Error(mensaje || "No se pudieron obtener los pedidos.");
  }

  return respuesta.json() as Promise<Pedido[]>;
}

export async function obtenerPedidoAdmin(id: number): Promise<Pedido> {
  const respuesta = await fetch(`/api/administracion/pedidos/${id}`, {
    cache: "no-store",
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();

    throw new Error(mensaje || "No se pudo obtener el pedido.");
  }

  return respuesta.json() as Promise<Pedido>;
}

export async function actualizarEstadoPedido(
  id: number,
  estado: string
): Promise<void> {
  const respuesta = await fetch(
    `/api/administracion/pedidos/${id}/estado`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ estado }),
    }
  );

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();

    throw new Error(mensaje || "No se pudo actualizar el estado.");
  }
}
