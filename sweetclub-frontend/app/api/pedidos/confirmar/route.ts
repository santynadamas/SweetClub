
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function obtenerToken(): Promise<string | undefined> {
  const almacenCookies = await cookies();

  return almacenCookies.get("sweetclub_token")?.value;
}

export async function POST(request: Request) {
  if (!API_URL) {
    return new Response("Falta configurar NEXT_PUBLIC_API_URL", {
      status: 500,
    });
  }

  const token = await obtenerToken();

  if (!token) {
    return new Response("Debes iniciar sesión para confirmar tu compra.", {
      status: 401,
    });
  }

  const respuesta = await fetch(`${API_URL}/api/Pedidos/confirmar`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: await request.text(),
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
}
