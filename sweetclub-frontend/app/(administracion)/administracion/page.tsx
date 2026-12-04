
import Link from "next/link";

import {
  Package,
  Tags,
  ShoppingBag,
  ArrowUpRight,
} from "lucide-react";

const secciones = [
  {
    nombre: "Productos",
    descripcion: "Administrá el catálogo de SweetClub.",
    ruta: "/administracion/productos",
    icono: Package,
  },
  {
    nombre: "Categorías",
    descripcion: "Organizá los productos por categorías.",
    ruta: "/administracion/categorias",
    icono: Tags,
  },
  {
    nombre: "Pedidos",
    descripcion: "Consultá y gestioná los pedidos.",
    ruta: "/administracion/pedidos",
    icono: ShoppingBag,
  },
];

export default function PaginaAdministracion() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-1 sm:space-y-8 sm:px-0">
      {/* ENCABEZADO */}
      <section>
        <p className="text-xs font-semibold tracking-[0.15em] text-primary sm:text-sm">
          PANEL DE CONTROL
        </p>

        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          ¡Bienvenido a SweetClub!
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
          Desde aquí podés administrar tu tienda y mantener todo organizado.
        </p>
      </section>

      {/* BANNER PRINCIPAL */}
      <section className="rounded-2xl bg-primary px-5 py-6 text-primary-foreground shadow-sm sm:p-8">
        <p className="text-xs font-medium opacity-80 sm:text-sm">
          Administración de tu tienda
        </p>

        <h2 className="mt-3 max-w-xl text-xl font-bold leading-snug sm:text-2xl">
          Todo lo que necesitás para gestionar SweetClub, en un solo lugar.
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-6 opacity-80">
          Gestioná tus productos, organizá las categorías y mantené el
          seguimiento de los pedidos de tus clientes.
        </p>
      </section>

      {/* ACCESOS RÁPIDOS */}
      <section>
        <div className="mb-4 sm:mb-5">
          <h2 className="text-lg font-bold text-foreground sm:text-xl">
            Accesos rápidos
          </h2>

          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Seleccioná una sección para comenzar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {secciones.map((seccion) => {
            const Icono = seccion.icono;

            return (
              <Link
                key={seccion.ruta}
                href={seccion.ruta}
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:border-primary hover:shadow-md sm:block sm:rounded-2xl sm:p-6 sm:hover:-translate-y-1"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground sm:size-12">
                  <Icono size={21} className="sm:hidden" />
                  <Icono size={23} className="hidden sm:block" />
                </div>

                <div className="min-w-0 flex-1 sm:mt-5">
                  <h3 className="text-base font-bold text-card-foreground sm:text-lg">
                    {seccion.nombre}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground sm:mt-2 sm:text-sm sm:leading-6">
                    {seccion.descripcion}
                  </p>
                </div>

                <ArrowUpRight
                  size={19}
                  className="shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
