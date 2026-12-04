
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function obtenerToken(): Promise<string | undefined> {
  const almacenCookies = await cookies();
  return almacenCookies.get("sweetclub_token")?.value;
}

type ContextoRuta = {
  params: Promise<{ productoId: string }>;
};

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

  const { productoId } = await params;
  const cantidad = new URL(request.url).searchParams.get("cantidad");

  if (!/^[1-9]\d*$/.test(productoId) || !cantidad || !/^[1-9]\d*$/.test(cantidad)) {
    return new Response("El producto y la cantidad deben ser válidos.", {
      status: 400,
    });
  }

  const respuesta = await fetch(
    `${API_URL}/api/Carritos/productos/${productoId}?cantidad=${cantidad}`,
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
        respuesta.headers.get("Content-Type") ?? "text/plain",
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

  const { productoId } = await params;

  if (!/^[1-9]\d*$/.test(productoId)) {
    return new Response("El producto debe ser válido.", {
      status: 400,
    });
  }

  const respuesta = await fetch(
    `${API_URL}/api/Carritos/productos/${productoId}`,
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
        respuesta.headers.get("Content-Type") ?? "text/plain",
    },
  });
}
