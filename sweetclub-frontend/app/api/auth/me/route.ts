
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function GET() {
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

    const respuestaBackend = await fetch(
      `${API_URL}/api/Auth/me`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    const datos = await respuestaBackend.json();

    return NextResponse.json(datos, {
      status: respuestaBackend.status,
    });
  } catch {
    return NextResponse.json(
      { mensaje: "No se pudo consultar la sesión." },
      { status: 503 }
    );
  }
}
