
import { jwtVerify } from "jose";

function obtenerRoles(valor: unknown): string[] {
  if (typeof valor === "string") {
    return [valor];
  }

  if (Array.isArray(valor)) {
    return valor.filter(
      (elemento): elemento is string =>
        typeof elemento === "string"
    );
  }

  return [];
}

export async function verificarJWT(
  token: string
): Promise<string[] | null> {
  const clave = process.env.JWT_SECRET;
  const emisor = process.env.JWT_ISSUER;
  const audiencia = process.env.JWT_AUDIENCE;

  if (!clave || !emisor || !audiencia) {
    throw new Error(
      "Faltan variables de configuración para verificar el JWT."
    );
  }

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(clave),
      {
        algorithms: ["HS256"],
        issuer: emisor,
        audience: audiencia,
      }
    );

    const roles = [
      ...obtenerRoles(payload["role"]),
      ...obtenerRoles(payload["roles"]),
      ...obtenerRoles(
        payload[
          "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
        ]
      ),
    ];

    return roles;
    } catch {
      return null;
    }
}
