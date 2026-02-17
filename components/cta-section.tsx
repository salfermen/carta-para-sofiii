"use client"

import Image from "next/image"
import { useInView } from "@/hooks/use-in-view"

export function CTASection() {
  const { ref, isInView } = useInView()

  return (
    <section ref={ref} className="relative overflow-hidden bg-primary py-24 lg:py-32">
      {/* Background image */}
      <div className="absolute inset-0 opacity-10">
        <Image
          src="/images/gallery-3.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <p
          className={`text-xs uppercase tracking-[0.3em] text-accent ${
            isInView ? "animate-fade-up" : "opacity-0"
          }`}
        >
          Contacto
        </p>
        <h2
          className={`mt-6 font-serif text-4xl leading-tight tracking-tight text-primary-foreground md:text-6xl lg:text-7xl ${
            isInView ? "animate-fade-up animation-delay-200" : "opacity-0"
          }`}
        >
          <span className="text-pretty">
            {"Listo para crear algo "}
            <span className="italic">extraordinario</span>
            {"?"}
          </span>
        </h2>
        <p
          className={`mx-auto mt-6 max-w-lg text-lg leading-relaxed text-primary-foreground/70 ${
            isInView ? "animate-fade-up animation-delay-400" : "opacity-0"
          }`}
        >
          Cada proyecto comienza con una conversacion. Cuentanos tu vision y
          juntos la haremos realidad.
        </p>
        <div
          className={`mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row ${
            isInView ? "animate-fade-up animation-delay-600" : "opacity-0"
          }`}
        >
          <a
            href="#contacto"
            className="rounded-full bg-background px-8 py-3.5 text-sm font-medium text-foreground transition-all duration-300 hover:bg-background/90"
          >
            Iniciar proyecto
          </a>
          <a
            href="#contacto"
            className="group flex items-center gap-2 rounded-full border border-primary-foreground/30 px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:border-primary-foreground/60"
          >
            Agendar llamada
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
