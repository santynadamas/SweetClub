
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(solicitud: Request) {
  try {
    const almacenCookies = await cookies();
    const token = almacenCookies.get("sweetclub_token")?.value;

    if (!token) {
      return NextResponse.json(
        { mensaje: "No estás autenticado." },
        { status: 401 }
      );
    }

    const datos = await solicitud.json();

    const respuesta = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Categorias`,
      {
        method: "POST",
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
      { mensaje: "No se pudo crear la categoría." },
      { status: 500 }
    );
  }
}
