
export interface DireccionEntrega {
  id: number;
  nombreDestinatario: string;
  pais: string;
  departamento: string;
  ciudad: string;
  barrio: string;
  calle: string;
  numeroCasa: string;
  referencia: string | null;
  telefono: string;
  esPrincipal: boolean;
  fechaCreacion: string;
}

export interface CrearDireccionEntrega {
  nombreDestinatario: string;
  pais: string;
  departamento: string;
  ciudad: string;
  barrio: string;
  calle: string;
  numeroCasa: string;
  referencia: string | null;
  telefono: string;
}
