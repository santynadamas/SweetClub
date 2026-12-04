
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function POST(request: NextRequest) {
  try {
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

    const formulario = await request.formData();

    const respuestaBackend = await fetch(
      `${API_URL}/api/Productos`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formulario,
        cache: "no-store",
      }
    );

    const contenido = await respuestaBackend.text();

    return new NextResponse(contenido, {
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
