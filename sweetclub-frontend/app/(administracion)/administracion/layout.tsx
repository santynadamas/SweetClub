import { Suspense } from "react";
import type { ReactNode } from "react";

import { BarraLateralAdmin } from "@/components/navegacion/barra-lateral-admin";

export default function LayoutAdministracion({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground lg:flex-row">
      <Suspense
        fallback={
          <div className="hidden h-screen w-56 shrink-0 bg-card lg:block" />
        }
      >
        <BarraLateralAdmin />
      </Suspense>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="flex min-h-20 items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="min-w-0">
            <p className="text-sm font-medium text-muted-foreground">
              SweetClub / Panel de control
            </p>
            <h2 className="text-xl font-bold text-foreground">
              Administración
            </h2>
          </div>

          <p className="hidden text-sm font-medium text-muted-foreground sm:block">
            Panel administrativo
          </p>
        </header>

        <main className="w-full min-w-0 flex-1 px-4 pb-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}