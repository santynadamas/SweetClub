
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface ParametrosRuta {
  params: Promise<{
    id: string;
  }>;
}

export async function PUT(
  request: NextRequest,
  { params }: ParametrosRuta
) {
  try {
    const { id } = await params;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return NextResponse.json(
        { mensaje: "El identificador del producto no es válido." },
        { status: 400 }
      );
    }

    const almacenamientoCookies = await cookies();
    const token = almacenamientoCookies.get("sweetclub_token")?.value;

    if (!token) {
      return NextResponse.json(
        { mensaje: "No hay una sesión iniciada." },
        { status: 401 }
      );
    }

    if (!API_URL) {
      return NextResponse.json(
        { mensaje: "Falta configurar la URL de la API." },
        { status: 500 }
      );
    }

    const datos = await request.json();

    const respuestaBackend = await fetch(
      `${API_URL}/api/Productos/${id}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(datos),
        cache: "no-store",
      }
    );

    const contenido = await respuestaBackend.text();

    return new NextResponse(contenido || null, {
      status: respuestaBackend.status,
      headers: {
        "Content-Type":
          respuestaBackend.headers.get("content-type") ??
          "application/json",
      },
    });
  } catch {
    return NextResponse.json(
      { mensaje: "No se pudo conectar con el servidor." },
      { status: 503 }
    );
  }
}


export async function DELETE(
  request: NextRequest,
  { params }: ParametrosRuta
) {
  try {
    const { id } = await params;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return NextResponse.json(
        { mensaje: "El identificador del producto no es válido." },
        { status: 400 }
      );
    }

    const almacenamientoCookies = await cookies();
    const token = almacenamientoCookies.get("sweetclub_token")?.value;

    if (!token) {
      return NextResponse.json(
        { mensaje: "No hay una sesión iniciada." },
        { status: 401 }
      );
    }

    if (!API_URL) {
      return NextResponse.json(
        { mensaje: "Falta configurar la URL de la API." },
        { status: 500 }
      );
    }

    const respuestaBackend = await fetch(
      `${API_URL}/api/Productos/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    const contenido = await respuestaBackend.text();

    return new NextResponse(contenido || null, {
      status: respuestaBackend.status,
      headers: {
        "Content-Type":
          respuestaBackend.headers.get("content-type") ??
          "application/json",
      },
    });
  } catch {
    return NextResponse.json(
      { mensaje: "No se pudo conectar con el servidor." },
      { status: 503 }
    );
  }
}
