
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function obtenerToken(): Promise<string | undefined> {
  const almacenCookies = await cookies();
  return almacenCookies.get("sweetclub_token")?.value;
}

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

  const token = await obtenerToken();

  if (!token) {
    return new Response("Debes iniciar sesión para consultar tus pedidos.", {
      status: 401,
    });
  }

  const respuesta = await fetch(
    `${API_URL}/api/Pedidos/mis-pedidos/${id}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  const contenido = await respuesta.text();

  return new Response(contenido || null, {
    status: respuesta.status,
    headers: {
      "Content-Type":
        respuesta.headers.get("Content-Type") ?? "text/plain",
    },
  });
}
