"use client"

import { useInView } from "@/hooks/use-in-view"

const services = [
  {
    number: "01",
    title: "Diseno de Interiores",
    description:
      "Transformamos espacios en experiencias unicas que reflejan tu esencia y estilo personal.",
  },
  {
    number: "02",
    title: "Fotografia Editorial",
    description:
      "Capturamos momentos y texturas con un enfoque artistico que eleva cada proyecto.",
  },
  {
    number: "03",
    title: "Branding & Identidad",
    description:
      "Creamos identidades visuales memorables que conectan con tu audiencia ideal.",
  },
  {
    number: "04",
    title: "Direccion Creativa",
    description:
      "Guiamos proyectos desde la conceptualizacion hasta la realizacion con vision artistica.",
  },
]

export function ServicesSection() {
  const { ref, isInView } = useInView(0.05)

  return (
    <section
      id="servicios"
      ref={ref}
      className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32"
    >
      {/* Section header */}
      <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p
            className={`text-xs uppercase tracking-[0.3em] text-accent ${
              isInView ? "animate-fade-up" : "opacity-0"
            }`}
          >
            Servicios
          </p>
          <h2
            className={`mt-3 font-serif text-4xl tracking-tight text-foreground md:text-6xl ${
              isInView ? "animate-fade-up animation-delay-200" : "opacity-0"
            }`}
          >
            <span className="text-balance">
              Lo que <span className="italic">hacemos</span>
            </span>
          </h2>
        </div>
      </div>

      {/* Services list */}
      <div className="flex flex-col">
        {services.map((service, index) => (
          <div
            key={service.number}
            className={`group cursor-pointer border-t border-border py-8 transition-all duration-500 last:border-b hover:bg-secondary/50 hover:px-6 lg:py-10 ${
              isInView ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: `${(index + 2) * 150}ms` }}
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-6">
                <span className="text-sm text-accent">{service.number}</span>
                <h3 className="font-serif text-2xl text-foreground transition-colors duration-300 group-hover:text-accent md:text-3xl">
                  {service.title}
                </h3>
              </div>
              <div className="flex items-center gap-6 md:max-w-sm">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <svg
                  className="hidden h-5 w-5 shrink-0 text-foreground transition-all duration-300 group-hover:translate-x-2 group-hover:text-accent md:block"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                  />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
