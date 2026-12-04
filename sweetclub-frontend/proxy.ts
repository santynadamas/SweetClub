
import { NextRequest, NextResponse } from "next/server";

import { verificarJWT } from "@/lib/verificar-jwt";

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("sweetclub_token")?.value;

  // Si no existe el token, redirigir al inicio de sesión.
  if (!token) {
    const respuesta = NextResponse.redirect(
      new URL(
        "/iniciar-sesion?redirect=/administracion",
        request.url
      )
    );

    return respuesta;
  }

  // Verificar la firma y recuperar los roles del usuario.
  const roles = await verificarJWT(token);

  // Si el token no es válido, eliminar la cookie y redirigir.
  if (roles === null) {
    const respuesta = NextResponse.redirect(
      new URL("/iniciar-sesion", request.url)
    );

    respuesta.cookies.delete("sweetclub_token");

    return respuesta;
  }

  // Si no tiene el rol Admin, impedir el acceso.
  if (!roles.includes("Admin")) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Si es administrador, permitir el acceso.
  return NextResponse.next();
}

export const config = {
  matcher: ["/administracion/:path*"],
};
