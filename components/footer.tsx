"use client"

import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="font-serif text-2xl tracking-tight text-foreground">
              Atelier
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Creando experiencias visuales que trascienden lo ordinario desde
              2014.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              <p className="text-xs uppercase tracking-widest text-foreground">
                Navegacion
              </p>
              <ul className="flex flex-col gap-3">
                {["Inicio", "Galeria", "Nosotros", "Servicios", "Contacto"].map(
                  (item) => (
                    <li key={item}>
                      <Link
                        href={`#${item.toLowerCase()}`}
                        className="text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
                      >
                        {item}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-xs uppercase tracking-widest text-foreground">
                Redes
              </p>
              <ul className="flex flex-col gap-3">
                {["Instagram", "LinkedIn", "Behance", "Dribbble"].map(
                  (item) => (
                    <li key={item}>
                      <Link
                        href="#"
                        className="text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
                      >
                        {item}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4">
            <p className="text-xs uppercase tracking-widest text-foreground">
              Newsletter
            </p>
            <p className="text-sm text-muted-foreground">
              Recibe inspiracion directamente en tu bandeja de entrada.
            </p>
            <form
              className="flex gap-2"
              onSubmit={(e: React.FormEvent) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 border-b border-border bg-transparent py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none transition-colors duration-300"
                aria-label="Email para newsletter"
              />
              <button
                type="submit"
                className="rounded-full bg-primary px-5 py-2 text-xs font-medium uppercase tracking-widest text-primary-foreground transition-all duration-300 hover:opacity-90"
              >
                Enviar
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            2026 Atelier. Todos los derechos reservados.
          </p>
          <p className="text-xs text-muted-foreground">
            Hecho con pasion y dedicacion
          </p>
        </div>
      </div>

      {/* Big brand text */}
      <div className="overflow-hidden border-t border-border py-8">
        <p className="text-center font-serif text-[8vw] leading-none tracking-tight text-foreground/5 select-none">
          ATELIER
        </p>
      </div>
    </footer>
  )
}
