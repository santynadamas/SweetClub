
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingBag,
  Store,
  ChevronLeft,
} from "lucide-react";

const enlaces = [
  {
    nombre: "Inicio",
    ruta: "/administracion",
    icono: LayoutDashboard,
  },
  {
    nombre: "Productos",
    ruta: "/administracion/productos",
    icono: Package,
  },
  {
    nombre: "Categorías",
    ruta: "/administracion/categorias",
    icono: Tags,
  },
  {
    nombre: "Pedidos",
    ruta: "/administracion/pedidos",
    icono: ShoppingBag,
  },
];

export function BarraLateralAdmin() {
  const rutaActual = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col bg-card lg:h-screen lg:w-64 lg:border-r lg:border-border">
      <div className="flex h-16 shrink-0 items-center gap-3 px-4 sm:px-6 lg:h-20">
        <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Store size={21} />
        </div>

        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-card-foreground">
            SweetClub
          </h1>
          <p className="text-xs font-medium text-muted-foreground">
            Administración
          </p>
        </div>
      </div>

      <nav className="flex flex-row gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:gap-2 lg:overflow-visible lg:px-4 lg:py-7">
        <p className="mb-2 hidden px-3 text-xs font-bold uppercase tracking-widest text-muted-foreground lg:block">
          Menú principal
        </p>

        {enlaces.map((enlace) => {
          const Icono = enlace.icono;

          const activo =
            rutaActual === enlace.ruta ||
            (enlace.ruta !== "/administracion" &&
              rutaActual.startsWith(`${enlace.ruta}/`));

          return (
            <Link
              key={enlace.ruta}
              href={enlace.ruta}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors lg:gap-3 lg:py-3 ${
                activo
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icono size={19} strokeWidth={2} />
              <span>{enlace.nombre}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto hidden p-4 lg:block">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ChevronLeft size={19} />
          Volver a la tienda
        </Link>
      </div>
    </aside>
  );
}
