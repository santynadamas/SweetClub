"use client";

import { ThemeProvider as ProveedorTemaNext } from "next-themes";
import type { ComponentProps } from "react";

export function ProveedorTema({
  children,
  ...props
}: ComponentProps<typeof ProveedorTemaNext>) {
  return (
    <ProveedorTemaNext
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      {children}
    </ProveedorTemaNext>
  );
}