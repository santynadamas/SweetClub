
export interface Producto {
  id: number;
  nombre: string;
  descripcion: string | null;
  precio: number;
  stock: number;
  estaActivo: boolean;
  imagenUrl: string | null;
  imagenPublicId: string | null;
  categoriaId: number;
  categoria: string;
  fechaCreacion: string;
  fechaActualizacion: string | null;
}
