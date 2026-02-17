"use client"

import Image from "next/image"
import { useInView } from "@/hooks/use-in-view"

export function HeroSection() {
  const { ref, isInView } = useInView()

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      {/* Decorative elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-32 right-12 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-20 left-8 h-56 w-56 rounded-full bg-muted blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Left: Copy */}
        <div className="flex flex-col gap-8">
          <div
            className={`inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs uppercase tracking-widest text-muted-foreground ${
              isInView ? "animate-fade-up" : "opacity-0"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Dise&ntilde;o Exclusivo
          </div>

          <h1
            className={`font-serif text-5xl leading-tight tracking-tight text-foreground md:text-7xl lg:text-8xl ${
              isInView ? "animate-fade-up animation-delay-200" : "opacity-0"
            }`}
          >
            <span className="text-balance">
              El arte de lo{" "}
              <span className="italic text-accent">esencial</span>
            </span>
          </h1>

          <p
            className={`max-w-md text-lg leading-relaxed text-muted-foreground ${
              isInView ? "animate-fade-up animation-delay-400" : "opacity-0"
            }`}
          >
            Cada espacio cuenta una historia. Creamos experiencias visuales que
            transforman lo ordinario en extraordinario.
          </p>

          <div
            className={`flex items-center gap-4 ${
              isInView ? "animate-fade-up animation-delay-600" : "opacity-0"
            }`}
          >
            <a
              href="#galeria"
              className="rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:opacity-90"
            >
              Explorar
            </a>
            <a
              href="#nosotros"
              className="group flex items-center gap-2 text-sm font-medium text-foreground transition-colors duration-300 hover:text-accent"
            >
              Conocer m&aacute;s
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

        {/* Right: Hero Image */}
        <div
          className={`relative ${
            isInView ? "animate-scale-in animation-delay-400" : "opacity-0"
          }`}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/images/hero.jpg"
              alt="Arquitectura moderna minimalista"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          {/* Floating card */}
          <div className="absolute -bottom-6 -left-6 animate-float rounded-xl border border-border bg-card/90 px-6 py-4 shadow-lg backdrop-blur-sm">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              Proyectos
            </p>
            <p className="font-serif text-3xl text-foreground">150+</p>
          </div>
        </div>
      </div>
    </section>
  )
}
