
export interface DetallePedido {
  id: number;
  productoId: number;
  nombreProducto: string;
  categoriaNombre: string;
  precioUnitario: number;
  cantidad: number;
  subtotal: number;
}

export interface Pedido {
  id: number;
  fechaPedido: string;
  estado: string;
  total: number;
  nombreDestinatario: string;
  paisEntrega: string;
  departamentoEntrega: string;
  ciudadEntrega: string;
  barrioEntrega: string;
  calleEntrega: string;
  numeroCasaEntrega: string;
  referenciaEntrega: string | null;
  telefonoEntrega: string;
  detalles: DetallePedido[];
}

export interface ConfirmarCompra {
  direccionEntregaId: number;
}
