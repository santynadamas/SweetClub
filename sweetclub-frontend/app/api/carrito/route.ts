
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function obtenerToken(): Promise<string | undefined> {
  const almacenCookies = await cookies();
  return almacenCookies.get("sweetclub_token")?.value;
}

export async function GET() {
  if (!API_URL) {
    return new Response("Falta configurar NEXT_PUBLIC_API_URL", {
      status: 500,
    });
  }

  const token = await obtenerToken();

  if (!token) {
    return new Response("No has iniciado sesión.", { status: 401 });
  }

  const respuesta = await fetch(`${API_URL}/api/Carritos`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const contenido = await respuesta.text();

  return new Response(contenido, {
    status: respuesta.status,
    headers: {
      "Content-Type":
        respuesta.headers.get("Content-Type") ?? "application/json",
    },
  });
}

export async function POST(request: Request) {
  if (!API_URL) {
    return new Response("Falta configurar NEXT_PUBLIC_API_URL", {
      status: 500,
    });
  }

  const token = await obtenerToken();

  if (!token) {
    return new Response("No has iniciado sesión.", { status: 401 });
  }

  const datos = await request.json();

  const respuesta = await fetch(`${API_URL}/api/Carritos/productos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(datos),
  });

  const contenido = await respuesta.text();

  return new Response(contenido, {
    status: respuesta.status,
    headers: {
      "Content-Type":
        respuesta.headers.get("Content-Type") ?? "text/plain",
    },
  });
}

export async function DELETE() {
  if (!API_URL) {
    return new Response("Falta configurar NEXT_PUBLIC_API_URL", {
      status: 500,
    });
  }

  const token = await obtenerToken();

  if (!token) {
    return new Response("No has iniciado sesión.", { status: 401 });
  }

  const respuesta = await fetch(`${API_URL}/api/Carritos`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (respuesta.status === 204) {
    return new Response(null, { status: 204 });
  }

  const contenido = await respuesta.text();

  return new Response(contenido, {
    status: respuesta.status,
    headers: {
      "Content-Type":
        respuesta.headers.get("Content-Type") ?? "text/plain",
    },
  });
}
