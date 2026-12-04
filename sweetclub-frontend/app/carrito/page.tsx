
import type { Metadata } from "next";

import { CarritoCliente } from "@/components/interfaz/carrito-cliente";

export const metadata: Metadata = {
  title: "Mi carrito",
  description: "Revisa los productos que agregaste a tu carrito en SweetClub.",
};

export default function PaginaCarrito() {
  return (
    <main className="min-h-screen bg-background px-6 py-12 text-foreground">
      <div className="mx-auto max-w-7xl">
        <section className="mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">
            SweetClub
          </p>

          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Mi carrito
          </h1>

          <p className="mt-3 text-muted-foreground">
            Revisa tus productos y prepara tu próximo pedido.
          </p>
        </section>

        <CarritoCliente />
      </div>
    </main>
  );
}
