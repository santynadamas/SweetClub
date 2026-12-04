
export interface DetalleCarrito {
  id: number;
  productoId: number;
  nombreProducto: string;
  precioUnitario: number;
  cantidad: number;
  subtotal: number;
}

export interface Carrito {
  id: number;
  detalles: DetalleCarrito[];
  total: number;
}

export interface AgregarProductoCarrito {
  productoId: number;
  cantidad: number;
}
