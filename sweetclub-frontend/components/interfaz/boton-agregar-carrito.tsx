
"use client";

import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { agregarProductoCarrito } from "@/services/carrito.service";

interface Props {
  productoId: number;
  stock: number;
}

export function BotonAgregarCarrito({ productoId, stock }: Props) {
  const [cargando, setCargando] = useState(false);

  async function manejarAgregar() {
    try {
      setCargando(true);

      await agregarProductoCarrito({
        productoId,
        cantidad: 1,
      });

      toast.success("¡Agregado al carrito!", {
        description: "El producto se agregó correctamente a tu carrito.",
      });
    } catch (error: unknown) {
      toast.error("No se pudo agregar el producto", {
        description:
          error instanceof Error
            ? error.message
            : "Ocurrió un error inesperado.",
      });
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={manejarAgregar}
        disabled={cargando || stock <= 0}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <ShoppingCart size={18} />

        {stock <= 0
          ? "Sin stock"
          : cargando
            ? "Agregando..."
            : "Agregar al carrito"}
      </button>
    </div>
  );
}
