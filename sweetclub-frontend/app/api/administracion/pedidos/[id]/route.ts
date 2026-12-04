
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (!/^[1-9]\d*$/.test(id)) {
    return new Response("El identificador del pedido no es válido.", {
      status: 400,
    });
  }

  if (!API_URL) {
    return new Response("Falta configurar NEXT_PUBLIC_API_URL", {
      status: 500,
    });
  }

  const almacenCookies = await cookies();
  const token = almacenCookies.get("sweetclub_token")?.value;

  if (!token) {
    return new Response("Debes iniciar sesión para consultar el pedido.", {
      status: 401,
    });
  }

  try {
    const respuesta = await fetch(`${API_URL}/api/Pedidos/${id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    const contenido = await respuesta.text();

    return new Response(contenido || null, {
      status: respuesta.status,
      headers: {
        "Content-Type":
          respuesta.headers.get("Content-Type") ?? "text/plain",
      },
    });
  } catch {
    return new Response("No se pudo obtener el pedido.", {
      status: 500,
    });
  }
}
