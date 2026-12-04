
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

interface ParametrosRuta {
  params: Promise<{ id: string }>;
}

async function obtenerToken() {
  const almacenCookies = await cookies();
  return almacenCookies.get("sweetclub_token")?.value;
}

export async function PUT(
  solicitud: Request,
  { params }: ParametrosRuta
) {
  try {
    const { id } = await params;
    const idCategoria = Number(id);

    if (!Number.isInteger(idCategoria) || idCategoria <= 0) {
      return NextResponse.json(
        { mensaje: "El identificador de la categoría no es válido." },
        { status: 400 }
      );
    }

    const token = await obtenerToken();

    if (!token) {
      return NextResponse.json(
        { mensaje: "No estás autenticado." },
        { status: 401 }
      );
    }

    const datos = await solicitud.json();

    const respuesta = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Categorias/${idCategoria}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(datos),
        cache: "no-store",
      }
    );

    const contenido = await respuesta.text();

    return new NextResponse(contenido || null, {
      status: respuesta.status,
      headers: {
        "Content-Type":
          respuesta.headers.get("Content-Type") ?? "application/json",
      },
    });
  } catch {
    return NextResponse.json(
      { mensaje: "No se pudo actualizar la categoría." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  solicitud: Request,
  { params }: ParametrosRuta
) {
  try {
    const { id } = await params;
    const idCategoria = Number(id);

    if (!Number.isInteger(idCategoria) || idCategoria <= 0) {
      return NextResponse.json(
        { mensaje: "El identificador de la categoría no es válido." },
        { status: 400 }
      );
    }

    const token = await obtenerToken();

    if (!token) {
      return NextResponse.json(
        { mensaje: "No estás autenticado." },
        { status: 401 }
      );
    }

    const respuesta = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Categorias/${idCategoria}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    const contenido = await respuesta.text();

    return new NextResponse(contenido || null, {
      status: respuesta.status,
      headers: {
        "Content-Type":
          respuesta.headers.get("Content-Type") ?? "application/json",
      },
    });
  } catch {
    return NextResponse.json(
      { mensaje: "No se pudo eliminar la categoría." },
      { status: 500 }
    );
  }
}
