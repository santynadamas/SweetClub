
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function obtenerToken(): Promise<string | undefined> {
  const almacenCookies = await cookies();
  return almacenCookies.get("sweetclub_token")?.value;
}

type ContextoRuta = {
  params: Promise<{ id: string }>;
};

function esIdValido(id: string): boolean {
  return /^[1-9]\d*$/.test(id);
}

export async function GET(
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

  if (!esIdValido(id)) {
    return new Response("El ID de la dirección no es válido.", {
      status: 400,
    });
  }

  const respuesta = await fetch(
    `${API_URL}/api/DireccionesEntrega/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  const contenido = await respuesta.text();

  return new Response(contenido, {
    status: respuesta.status,
    headers: {
      "Content-Type":
        respuesta.headers.get("Content-Type") ?? "application/json",
    },
  });
}

export async function PUT(
  request: Request,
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

  if (!esIdValido(id)) {
    return new Response("El ID de la dirección no es válido.", {
      status: 400,
    });
  }

  const datos = await request.json();

  const respuesta = await fetch(
    `${API_URL}/api/DireccionesEntrega/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(datos),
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

export async function DELETE(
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

  if (!esIdValido(id)) {
    return new Response("El ID de la dirección no es válido.", {
      status: 400,
    });
  }

  const respuesta = await fetch(
    `${API_URL}/api/DireccionesEntrega/${id}`,
    {
      method: "DELETE",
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
