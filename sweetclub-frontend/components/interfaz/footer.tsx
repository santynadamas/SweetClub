
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-8 sm:flex-row">
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight text-card-foreground transition-colors hover:text-primary"
        >
          SweetClub<span className="text-primary">.</span>
        </Link>

        <p className="text-center text-xs text-muted-foreground">
          © 2026 SweetClub. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
