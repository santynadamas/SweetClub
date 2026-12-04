
export interface DatosInicioSesion {
  email: string;
  password: string;
}

export interface DatosRegistro {
  nombreCompleto: string;
  email: string;
  password: string;
}

// Respuesta que recibimos desde la API .NET.
export interface RespuestaInicioSesionApi {
  mensaje: string;
  token: string;
}

// Respuesta que recibe el frontend desde Next.js.
export interface RespuestaAutenticacion {
  mensaje: string;
}
