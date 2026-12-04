
import { NextRequest, NextResponse } from "next/server";

import type {
  DatosInicioSesion,
  RespuestaInicioSesionApi,
} from "@/types/autenticacion";

export async function POST(request: NextRequest) {
  try {
    const datos: DatosInicioSesion = await request.json();

    const respuestaBackend = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Auth/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(datos),
        cache: "no-store",
      }
    );

    if (!respuestaBackend.ok) {
      const error: unknown = await respuestaBackend.json();

      return NextResponse.json(error, {
        status: respuestaBackend.status,
      });
    }

    const resultado: RespuestaInicioSesionApi =
      await respuestaBackend.json();

    const respuesta = NextResponse.json({
      mensaje: resultado.mensaje,
    });

    respuesta.cookies.set("sweetclub_token", resultado.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return respuesta;
  } catch {
    return NextResponse.json(
      { mensaje: "No se pudo conectar con el servidor." },
      { status: 500 }
    );
  }
}
