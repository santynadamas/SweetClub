
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

interface DatosCambiarContrasena {
  contrasenaActual: string;
  contrasenaNueva: string;
  confirmarContrasenaNueva: string;
}

export async function PUT(request: NextRequest) {
  try {
    const almacenamientoCookies = await cookies();
    const token = almacenamientoCookies.get("sweetclub_token")?.value;

    if (!token) {
      return NextResponse.json(
        { mensaje: "Debés iniciar sesión para cambiar tu contraseña." },
        { status: 401 }
      );
    }

    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    if (!API_URL) {
      return NextResponse.json(
        { mensaje: "Falta configurar la URL de la API." },
        { status: 500 }
      );
    }

    const datos: DatosCambiarContrasena = await request.json();

    const respuestaBackend = await fetch(
      `${API_URL}/api/Auth/cambiar-contrasena`,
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

    const resultado: unknown = await respuestaBackend.json();

    return NextResponse.json(resultado, {
      status: respuestaBackend.status,
    });
  } catch {
    return NextResponse.json(
      { mensaje: "No se pudo conectar con el servidor." },
      { status: 500 }
    );
  }
}
