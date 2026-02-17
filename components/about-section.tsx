"use client"

import { useInView } from "@/hooks/use-in-view"

const stats = [
  { number: "12+", label: "Anos de experiencia" },
  { number: "150+", label: "Proyectos completados" },
  { number: "98%", label: "Clientes satisfechos" },
  { number: "25+", label: "Premios obtenidos" },
]

export function AboutSection() {
  const { ref, isInView } = useInView()

  return (
    <section
      id="nosotros"
      ref={ref}
      className="bg-card py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left column */}
          <div className="flex flex-col gap-8">
            <p
              className={`text-xs uppercase tracking-[0.3em] text-accent ${
                isInView ? "animate-slide-in-left" : "opacity-0"
              }`}
            >
              Sobre nosotros
            </p>
            <h2
              className={`font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl ${
                isInView ? "animate-slide-in-left animation-delay-200" : "opacity-0"
              }`}
            >
              <span className="text-balance">
                Dedicados a la{" "}
                <span className="italic">creatividad</span>, la cultura y el{" "}
                <span className="italic">crecimiento</span>
              </span>
            </h2>
            <div
              className={`h-px w-16 bg-accent ${
                isInView ? "animate-line-grow animation-delay-400" : "opacity-0"
              }`}
            />
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-8">
            <p
              className={`text-lg leading-relaxed text-muted-foreground ${
                isInView ? "animate-slide-in-right animation-delay-200" : "opacity-0"
              }`}
            >
              Somos un estudio creativo donde las marcas y las personas vienen a
              definir quienes son, a agudizar su vision y a labrar lo que viene
              a continuacion.
            </p>
            <p
              className={`leading-relaxed text-muted-foreground ${
                isInView ? "animate-slide-in-right animation-delay-400" : "opacity-0"
              }`}
            >
              Ayudamos a las marcas a encontrar su voz a traves de la narrativa
              y el branding. Porque cuando la vida y el trabajo se mueven en
              sincronia, las mejores ideas no solo suceden, fluyen.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-2 border-t border-border pt-6 ${
                isInView ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${(index + 3) * 200}ms` }}
            >
              <span className="font-serif text-4xl text-foreground md:text-5xl">
                {stat.number}
              </span>
              <span className="text-sm text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
