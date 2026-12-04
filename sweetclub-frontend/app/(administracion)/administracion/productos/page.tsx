
import { Suspense } from "react";

import { obtenerProductos } from "@/services/producto.service";
import { GestionProductos } from "@/components/administracion/gestion-productos";

async function ListaProductos() {
  const productos = await obtenerProductos();

  return <GestionProductos productos={productos} />;
}

export default function PaginaProductos() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl p-6">
          <p className="text-sm text-muted-foreground">
            Cargando productos...
          </p>
        </div>
      }
    >
      <ListaProductos />
    </Suspense>
  );
}
