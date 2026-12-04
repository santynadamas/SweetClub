
import { NextResponse } from "next/server";

export async function POST() {
  const respuesta = NextResponse.json({
    mensaje: "Sesión cerrada correctamente.",
  });

  respuesta.cookies.set("sweetclub_token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(0),
  });

  return respuesta;
}
