
import { Suspense } from "react";

import { obtenerCategorias } from "@/services/categoria.service";
import { GestionCategorias } from "@/components/administracion/gestion-categorias";

async function ListaCategorias() {
  const categorias = await obtenerCategorias();

  return <GestionCategorias categorias={categorias} />;
}

export default function PaginaCategorias() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl p-6">
          <p className="text-sm text-muted-foreground">
            Cargando categorías...
          </p>
        </div>
      }
    >
      <ListaCategorias />
    </Suspense>
  );
}
