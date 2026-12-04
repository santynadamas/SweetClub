
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

interface ParametrosRuta {
  params: Promise<{ id: string }>;
}

export async function PUT(
  solicitud: NextRequest,
  { params }: ParametrosRuta
) {
  try {
    const { id } = await params;
    const idProducto = Number(id);

    if (!Number.isInteger(idProducto) || idProducto <= 0) {
      return NextResponse.json(
        { mensaje: "El identificador del producto no es válido." },
        { status: 400 }
      );
    }

    const almacenCookies = await cookies();
    const token = almacenCookies.get("sweetclub_token")?.value;

    if (!token) {
      return NextResponse.json(
        { mensaje: "No estás autenticado." },
        { status: 401 }
      );
    }

    const formulario = await solicitud.formData();

    const respuesta = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Productos/${idProducto}/imagen`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formulario,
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
      { mensaje: "No se pudo actualizar la imagen del producto." },
      { status: 500 }
    );
  }
}
