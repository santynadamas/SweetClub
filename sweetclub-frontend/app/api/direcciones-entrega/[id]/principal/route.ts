
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function obtenerToken(): Promise<string | undefined> {
  const almacenCookies = await cookies();
  return almacenCookies.get("sweetclub_token")?.value;
}

type ContextoRuta = {
  params: Promise<{ id: string }>;
};

export async function PUT(
  _request: Request,
  { params }: ContextoRuta
) {
  if (!API_URL) {
    return new Response("Falta configurar NEXT_PUBLIC_API_URL", {
      status: 500,
    });
  }

  const token = await obtenerToken();

  if (!token) {
    return new Response("No has iniciado sesión.", { status: 401 });
  }

  const { id } = await params;

  if (!/^[1-9]\d*$/.test(id)) {
    return new Response("El ID de la dirección no es válido.", {
      status: 400,
    });
  }

  const respuesta = await fetch(
    `${API_URL}/api/DireccionesEntrega/${id}/principal`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (respuesta.status === 204) {
    return new Response(null, { status: 204 });
  }

  const contenido = await respuesta.text();

  return new Response(contenido, {
    status: respuesta.status,
    headers: {
      "Content-Type":
        respuesta.headers.get("Content-Type") ?? "application/json",
    },
  });
}
