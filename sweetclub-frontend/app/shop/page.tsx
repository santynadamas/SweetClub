
import { Suspense } from "react";

import { obtenerProductos } from "@/services/producto.service";
import { CatalogoProductos } from "@/components/interfaz/catalogo-productos";

async function ContenidoShop() {
  const productos = await obtenerProductos();

  return <CatalogoProductos productos={productos} />;
}

function CargandoShop() {
  return (
    <main className="min-h-screen bg-background px-6 py-20">
      <div className="mx-auto max-w-7xl animate-pulse space-y-8">
        <div className="h-10 max-w-sm rounded-xl bg-muted" />
        <div className="h-5 max-w-xl rounded-xl bg-muted" />

        <div className="grid grid-cols-2 gap-4 pt-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 10 }).map((_, indice) => (
            <div
              key={indice}
              className="aspect-[4/3] rounded-2xl bg-muted"
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<CargandoShop />}>
      <ContenidoShop />
    </Suspense>
  );
}
