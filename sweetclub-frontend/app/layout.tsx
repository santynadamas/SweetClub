
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Urbanist } from "next/font/google";
import { Toaster } from "sonner";

import { ProveedorTema } from "@/components/interfaz/proveedor-tema";
import { ProveedorAutenticacion } from "@/components/autenticacion/proveedor-autenticacion";
import { Navbar } from "@/components/navegacion/navbar";
import { Footer } from "@/components/interfaz/footer";

import "./globals.css";

const fuentePrincipal = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "SweetClub | Tiramisu & More",
    template: "%s | SweetClub",
  },
  description:
    "Descubrí nuestros deliciosos tiramisús y disfrutá de cada momento con SweetClub.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${fuentePrincipal.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ProveedorTema>
          <ProveedorAutenticacion>
            <Navbar />

            <main className="flex-1">
              {children}
            </main>

            <Footer />

            <Toaster
              position="top-right"
              closeButton
              duration={3500}
              theme="light"
              toastOptions={{
                className:
                  "!rounded-2xl !border-[#E8D8C8] !bg-[#FFF8F0] !text-[#493329] !shadow-lg",
                classNames: {
                  title: "!font-bold !text-[#493329]",
                  description: "!text-[#806657]",
                  closeButton:
                    "!border-[#E8D8C8] !bg-[#F8F0E7] !text-[#806657]",
                },
              }}
            />
          </ProveedorAutenticacion>
        </ProveedorTema>
      </body>
    </html>
  );
}
