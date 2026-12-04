
"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ChevronDown,
  ShoppingCart,
  UserRound,
  LogOut,
  LayoutDashboard,
  Package,
  MapPin,
  Menu,
  X,
  Store,
  House,
  ArrowRight,
  Sun,
  Moon,
} from "lucide-react";

import { useAutenticacion } from "@/components/autenticacion/proveedor-autenticacion";

function suscripcionVacia() {
  return () => {};
}

function obtenerEstadoDelNavegador() {
  return true;
}

function obtenerEstadoDelServidor() {
  return false;
}

export function Navbar() {
  const {
    usuario,
    cargando,
    autenticado,
    esAdministrador,
    cerrarSesion,
  } = useAutenticacion();

  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();

  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);

  const temaMontado = useSyncExternalStore(
    suscripcionVacia,
    obtenerEstadoDelNavegador,
    obtenerEstadoDelServidor
  );

  const estaEnModoOscuro =
    temaMontado && resolvedTheme === "dark";

  function cambiarTema() {
    setTheme(estaEnModoOscuro ? "light" : "dark");
  }

  async function manejarCierreSesion() {
    try {
      await cerrarSesion();
      setMenuMovilAbierto(false);
      router.replace("/iniciar-sesion");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  }

  function cerrarMenuMovil() {
    setMenuMovilAbierto(false);
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E8DCCE] bg-[#FFF8F0]/95 backdrop-blur-xl dark:border-[#493329] dark:bg-[#241B17]/95">
      <nav className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 sm:px-8">

        {/* LOGO */}
        <Link
          href="/"
          onClick={cerrarMenuMovil}
          className="group flex shrink-0 flex-col"
        >
          <span className="text-[27px] font-extrabold leading-none tracking-[-1.8px] text-[#493329] transition-colors group-hover:text-[#80563F] dark:text-[#F8F4E3] dark:group-hover:text-[#D3A982]">
            SweetClub<span className="text-[#A47755]">.</span>
          </span>

          <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.32em] text-[#A47755]">
            Postres Artesanales
          </span>
        </Link>

        {/* NAVEGACIÓN DESKTOP */}
        <div className="hidden items-center gap-10 md:flex">
          <Link
            href="/"
            className="group relative flex items-center py-3 text-[13px] font-semibold text-[#806B5B] transition-colors hover:text-[#A47755] dark:text-[#D0BFAF] dark:hover:text-[#D3A982]"
          >
            Inicio
            <span className="absolute bottom-1 left-0 h-px w-0 bg-[#A47755] transition-all duration-300 group-hover:w-full" />
          </Link>

          <Link
            href="/shop"
            className="group relative flex items-center py-3 text-[13px] font-semibold text-[#806B5B] transition-colors hover:text-[#A47755] dark:text-[#D0BFAF] dark:hover:text-[#D3A982]"
          >
            Tienda
            <span className="absolute bottom-1 left-0 h-px w-0 bg-[#A47755] transition-all duration-300 group-hover:w-full" />
          </Link>

          <Link 
            href="/acerca-de"
            className="group relative flex items-center py-3 text-[13px] font-semibold text-[#806B5B] transition-colors hover:text-[#A47755] dark:text-[#D0BFAF] dark:hover:text-[#D3A982]">
            Nosotros
            <span className="absolute bottom-1 left-0 h-px w-0 bg-[#A47755] transition-all duration-300 group-hover:w-full" />
            </Link>
          </div>

        {/* ACCIONES DESKTOP */}
        <div className="hidden items-center gap-3 md:flex">

          {/* CAMBIAR TEMA */}
          <button
            type="button"
            onClick={cambiarTema}
            aria-label={
              estaEnModoOscuro
                ? "Activar modo claro"
                : "Activar modo oscuro"
            }
            title={
              estaEnModoOscuro
                ? "Activar modo claro"
                : "Activar modo oscuro"
            }
            className="flex size-10 items-center justify-center rounded-full text-[#493329] transition-all duration-200 hover:bg-[#F1E5D8] hover:text-[#A47755] dark:text-[#F8F4E3] dark:hover:bg-[#493329] dark:hover:text-[#D3A982]"
          >
            {estaEnModoOscuro ? (
              <Sun size={20} strokeWidth={1.7} />
            ) : (
              <Moon size={20} strokeWidth={1.7} />
            )}
          </button>

          <Link
            href="/carrito"
            aria-label="Carrito de compras"
            className="flex size-10 items-center justify-center rounded-full text-[#493329] transition-all duration-200 hover:bg-[#F1E5D8] hover:text-[#A47755] dark:text-[#F8F4E3] dark:hover:bg-[#493329] dark:hover:text-[#D3A982]"
          >
            <ShoppingCart size={20} strokeWidth={1.7} />
          </Link>

          <span className="h-7 w-px bg-[#E8DCCE] dark:bg-[#493329]" />

          {cargando ? (
            <div className="size-10 animate-pulse rounded-full bg-[#E8DCCE] dark:bg-[#493329]" />
          ) : autenticado ? (
            <div className="group relative">
              <button
                type="button"
                aria-label="Menú de usuario"
                className="flex items-center gap-2.5 rounded-full border border-[#E8DCCE] bg-white/50 py-1.5 pl-1.5 pr-3.5 text-[#493329] transition-all duration-200 hover:border-[#C9AA8E] hover:bg-[#F8EFE5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A47755] dark:border-[#594437] dark:bg-[#30231D] dark:text-[#F8F4E3] dark:hover:border-[#A47755] dark:hover:bg-[#493329]"
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-[#EDE0D0] text-[#6B4636] dark:bg-[#493329] dark:text-[#E5C3A2]">
                  <UserRound size={16} strokeWidth={1.8} />
                </span>

                <span className="max-w-[125px] truncate text-[12px] font-semibold">
                  {usuario?.nombreCompleto || usuario?.email}
                </span>

                <ChevronDown
                  size={14}
                  className="text-[#A47755] transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                />
              </button>

              {/* MENÚ DE CUENTA */}
              <div className="invisible absolute right-0 top-full z-50 w-64 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="overflow-hidden rounded-2xl border border-[#E8DCCE] bg-[#FFF8F0] shadow-xl shadow-[#493329]/10 dark:border-[#594437] dark:bg-[#30231D] dark:shadow-black/30">
                  <div className="border-b border-[#E8DCCE] bg-[#F8EFE5] px-5 py-4 dark:border-[#594437] dark:bg-[#493329]">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A47755]">
                      Mi cuenta
                    </p>

                    <p className="mt-1.5 truncate text-sm font-bold text-[#493329] dark:text-[#F8F4E3]">
                      {usuario?.nombreCompleto || usuario?.email}
                    </p>
                  </div>

                  <div className="p-2">
                    <Link
                      href="/perfil"
                      className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-medium text-[#6B4636] transition-colors hover:bg-[#F2E7D8] dark:text-[#E5D4C4] dark:hover:bg-[#493329]"
                    >
                      <UserRound size={17} />
                      Mi perfil
                      <ArrowRight size={14} className="ml-auto text-[#B69A80]" />
                    </Link>

                    {!esAdministrador && (
                      <>
                        <Link
                          href="/mis-pedidos"
                          className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-medium text-[#6B4636] transition-colors hover:bg-[#F2E7D8] dark:text-[#E5D4C4] dark:hover:bg-[#493329]"
                        >
                          <Package size={17} />
                          Mis pedidos
                        </Link>

                        <Link
                          href="/direcciones"
                          className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-medium text-[#6B4636] transition-colors hover:bg-[#F2E7D8] dark:text-[#E5D4C4] dark:hover:bg-[#493329]"
                        >
                          <MapPin size={17} />
                          Mis direcciones
                        </Link>
                      </>
                    )}

                    {esAdministrador && (
                      <Link
                        href="/administracion"
                        className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-medium text-[#6B4636] transition-colors hover:bg-[#F2E7D8] dark:text-[#E5D4C4] dark:hover:bg-[#493329]"
                      >
                        <LayoutDashboard size={17} />
                        Administración
                      </Link>
                    )}
                  </div>

                  <div className="border-t border-[#E8DCCE] p-2 dark:border-[#594437]">
                    <button
                      type="button"
                      onClick={manejarCierreSesion}
                      className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-[13px] font-medium text-red-700 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
                    >
                      <LogOut size={17} />
                      Cerrar sesión
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <Link
              href="/iniciar-sesion"
              className="inline-flex items-center gap-2 rounded-full bg-[#633C27] px-5 py-3 text-[12px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#493329] dark:bg-[#A47755] dark:hover:bg-[#B68A68]"
            >
              <UserRound size={16} />
              Iniciar sesión
            </Link>
          )}
        </div>

        {/* ACCIONES MÓVILES */}
        <div className="flex items-center gap-1 md:hidden">

          {/* CAMBIAR TEMA */}
          <button
            type="button"
            onClick={cambiarTema}
            aria-label={
              estaEnModoOscuro
                ? "Activar modo claro"
                : "Activar modo oscuro"
            }
            title={
              estaEnModoOscuro
                ? "Activar modo claro"
                : "Activar modo oscuro"
            }
            className="flex size-10 items-center justify-center rounded-full text-[#493329] transition-colors hover:bg-[#F2E7D8] dark:text-[#F8F4E3] dark:hover:bg-[#493329]"
          >
            {estaEnModoOscuro ? (
              <Sun size={20} strokeWidth={1.8} />
            ) : (
              <Moon size={20} strokeWidth={1.8} />
            )}
          </button>

          <Link
            href="/carrito"
            aria-label="Carrito de compras"
            className="flex size-10 items-center justify-center rounded-full text-[#493329] transition-colors hover:bg-[#F2E7D8] dark:text-[#F8F4E3] dark:hover:bg-[#493329]"
          >
            <ShoppingCart size={20} strokeWidth={1.8} />
          </Link>

          <button
            type="button"
            aria-label={menuMovilAbierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuMovilAbierto}
            onClick={() => setMenuMovilAbierto(!menuMovilAbierto)}
            className="flex size-10 items-center justify-center rounded-full text-[#493329] transition-colors hover:bg-[#F2E7D8] dark:text-[#F8F4E3] dark:hover:bg-[#493329]"
          >
            {menuMovilAbierto ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* MENÚ MÓVIL */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 md:hidden ${
          menuMovilAbierto
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[#E8DCCE] bg-[#FFF8F0] px-5 pb-6 pt-4 dark:border-[#493329] dark:bg-[#241B17]">
            <div className="flex flex-col gap-1">
              <p className="mb-2 px-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A47755]">
                Navegación
              </p>

              <Link
                href="/"
                onClick={cerrarMenuMovil}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#6B4636] transition-colors hover:bg-[#F2E7D8] dark:text-[#E5D4C4] dark:hover:bg-[#493329]"
              >
                <House size={18} />
                Inicio
              </Link>

              <Link
                href="/shop"
                onClick={cerrarMenuMovil}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#6B4636] transition-colors hover:bg-[#F2E7D8] dark:text-[#E5D4C4] dark:hover:bg-[#493329]"
              >
                <Store size={18} />
                Tienda
              </Link>

              <Link
                href="/acerca-de"
                onClick={cerrarMenuMovil}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#6B4636] transition-colors hover:bg-[#F2E7D8] dark:text-[#E5D4C4] dark:hover:bg-[#493329]"
              >
                <UserRound size={18} />
                Nosotros
              </Link>

              <div className="my-3 border-t border-[#E8DCCE] dark:border-[#493329]" />

              {cargando ? (
                <div className="h-10 animate-pulse rounded-xl bg-[#E8DCCE] dark:bg-[#493329]" />
              ) : autenticado ? (
                <>
                  <div className="mb-2 rounded-xl bg-[#F8EFE5] px-4 py-3 dark:bg-[#30231D]">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A47755]">
                      Mi cuenta
                    </p>

                    <p className="mt-1 truncate text-sm font-bold text-[#493329] dark:text-[#F8F4E3]">
                      {usuario?.nombreCompleto || usuario?.email}
                    </p>
                  </div>

                  <Link
                    href="/perfil"
                    onClick={cerrarMenuMovil}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#6B4636] transition-colors hover:bg-[#F2E7D8] dark:text-[#E5D4C4] dark:hover:bg-[#493329]"
                  >
                    <UserRound size={18} />
                    Mi perfil
                  </Link>

                  {!esAdministrador && (
                    <>
                      <Link
                        href="/mis-pedidos"
                        onClick={cerrarMenuMovil}
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#6B4636] transition-colors hover:bg-[#F2E7D8] dark:text-[#E5D4C4] dark:hover:bg-[#493329]"
                      >
                        <Package size={18} />
                        Mis pedidos
                      </Link>

                      <Link
                        href="/direcciones"
                        onClick={cerrarMenuMovil}
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#6B4636] transition-colors hover:bg-[#F2E7D8] dark:text-[#E5D4C4] dark:hover:bg-[#493329]"
                      >
                        <MapPin size={18} />
                        Mis direcciones
                      </Link>
                    </>
                  )}

                  {esAdministrador && (
                    <Link
                      href="/administracion"
                      onClick={cerrarMenuMovil}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#6B4636] transition-colors hover:bg-[#F2E7D8] dark:text-[#E5D4C4] dark:hover:bg-[#493329]"
                    >
                      <LayoutDashboard size={18} />
                      Administración
                    </Link>
                  )}

                  <div className="my-2 border-t border-[#E8DCCE] dark:border-[#493329]" />

                  <button
                    type="button"
                    onClick={manejarCierreSesion}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-700 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
                  >
                    <LogOut size={18} />
                    Cerrar sesión
                  </button>
                </>
              ) : (
                <Link
                  href="/iniciar-sesion"
                  onClick={cerrarMenuMovil}
                  className="mt-1 flex items-center justify-center gap-2 rounded-full bg-[#633C27] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#493329] dark:bg-[#A47755] dark:hover:bg-[#B68A68]"
                >
                  <UserRound size={17} />
                  Iniciar sesión
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
