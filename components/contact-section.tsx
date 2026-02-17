"use client"

import { useInView } from "@/hooks/use-in-view"

export function ContactSection() {
  const { ref, isInView } = useInView()

  return (
    <section
      id="contacto"
      ref={ref}
      className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32"
    >
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Left */}
        <div className="flex flex-col gap-8">
          <p
            className={`text-xs uppercase tracking-[0.3em] text-accent ${
              isInView ? "animate-slide-in-left" : "opacity-0"
            }`}
          >
            Contacto
          </p>
          <h2
            className={`font-serif text-4xl tracking-tight text-foreground md:text-5xl ${
              isInView ? "animate-slide-in-left animation-delay-200" : "opacity-0"
            }`}
          >
            <span className="text-balance">
              Preguntanos <span className="italic">lo que quieras</span>
            </span>
          </h2>
          <p
            className={`max-w-md leading-relaxed text-muted-foreground ${
              isInView ? "animate-slide-in-left animation-delay-400" : "opacity-0"
            }`}
          >
            Ya seas una empresa buscando servicios creativos, una agencia que quiere
            escalar, o simplemente te inspira lo que construimos, conectemos.
          </p>

          {/* Contact info */}
          <div
            className={`mt-4 flex flex-col gap-6 ${
              isInView ? "animate-slide-in-left animation-delay-600" : "opacity-0"
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                <svg className="h-4 w-4 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <span className="text-sm text-muted-foreground">hola@atelier.studio</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                <svg className="h-4 w-4 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0115 0z" />
                </svg>
              </div>
              <span className="text-sm text-muted-foreground">Ciudad de Mexico, MX</span>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <form
          className={`flex flex-col gap-6 ${
            isInView ? "animate-slide-in-right animation-delay-200" : "opacity-0"
          }`}
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="firstName" className="text-xs uppercase tracking-widest text-muted-foreground">
                Nombre
              </label>
              <input
                id="firstName"
                type="text"
                className="border-b border-border bg-transparent py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none transition-colors duration-300"
                placeholder="Tu nombre"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="lastName" className="text-xs uppercase tracking-widest text-muted-foreground">
                Apellido
              </label>
              <input
                id="lastName"
                type="text"
                className="border-b border-border bg-transparent py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none transition-colors duration-300"
                placeholder="Tu apellido"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-xs uppercase tracking-widest text-muted-foreground">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="border-b border-border bg-transparent py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none transition-colors duration-300"
              placeholder="tu@email.com"
            />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="org" className="text-xs uppercase tracking-widest text-muted-foreground">
                Organizacion
              </label>
              <input
                id="org"
                type="text"
                className="border-b border-border bg-transparent py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none transition-colors duration-300"
                placeholder="Tu empresa"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="role" className="text-xs uppercase tracking-widest text-muted-foreground">
                Rol
              </label>
              <input
                id="role"
                type="text"
                className="border-b border-border bg-transparent py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none transition-colors duration-300"
                placeholder="Tu cargo"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-xs uppercase tracking-widest text-muted-foreground">
              Mensaje
            </label>
            <textarea
              id="message"
              rows={4}
              className="resize-none border-b border-border bg-transparent py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none transition-colors duration-300"
              placeholder="Cuentanos sobre tu proyecto..."
            />
          </div>
          <button
            type="submit"
            className="mt-4 w-fit rounded-full border border-foreground bg-transparent px-10 py-3 text-sm font-medium uppercase tracking-widest text-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
          >
            Enviar
          </button>
        </form>
      </div>
    </section>
  )
}
