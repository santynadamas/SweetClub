
import type {
  Pedido,
  ConfirmarCompra,
} from "@/types/pedido";

export async function confirmarCompra(
  datos: ConfirmarCompra
): Promise<Pedido> {
  const respuesta = await fetch("/api/pedidos/confirmar", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();

    throw new Error(
      mensaje || "No se pudo confirmar la compra."
    );
  }

  return respuesta.json() as Promise<Pedido>;
}

export async function obtenerMisPedidos(): Promise<Pedido[]> {
  const respuesta = await fetch("/api/pedidos", {
    cache: "no-store",
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();

    throw new Error(
      mensaje || "No se pudieron obtener tus pedidos."
    );
  }

  return respuesta.json() as Promise<Pedido[]>;
}

export async function obtenerMiPedido(id: number): Promise<Pedido> {
  const respuesta = await fetch(`/api/pedidos/${id}`, {
    cache: "no-store",
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();

    throw new Error(
      mensaje || "No se pudo obtener el pedido."
    );
  }

  return respuesta.json() as Promise<Pedido>;
}

export async function cancelarPedido(id: number): Promise<void> {
  const respuesta = await fetch(`/api/pedidos/${id}/cancelar`, {
    method: "PUT",
  });

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();

    throw new Error(
      mensaje || "No se pudo cancelar el pedido."
    );
  }
}
