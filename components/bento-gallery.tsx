"use client"

import Image from "next/image"
import { useInView } from "@/hooks/use-in-view"

const galleryItems = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Diseno interior elegante",
    title: "Espacios que inspiran",
    subtitle: "Interiorismo",
    span: "md:col-span-2 md:row-span-2",
    aspect: "aspect-square",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Ceramica artesanal",
    title: "Texturas naturales",
    subtitle: "Artesania",
    span: "md:col-span-1 md:row-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "Paisaje desertico",
    title: "Paisajes infinitos",
    subtitle: "Naturaleza",
    span: "md:col-span-1 md:row-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/gallery-4.jpg",
    alt: "Textil de lino",
    title: "El detalle importa",
    subtitle: "Texturas",
    span: "md:col-span-1 md:row-span-2",
    aspect: "aspect-[3/4] md:aspect-auto md:h-full",
  },
  {
    src: "/images/gallery-5.jpg",
    alt: "Retrato editorial",
    title: "Retratos con alma",
    subtitle: "Fotografia",
    span: "md:col-span-1 md:row-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/gallery-6.jpg",
    alt: "Espacio de trabajo",
    title: "Funcionalidad y estilo",
    subtitle: "Workspace",
    span: "md:col-span-1 md:row-span-1",
    aspect: "aspect-[4/3]",
  },
]

export function BentoGallery() {
  const { ref, isInView } = useInView(0.05)

  return (
    <section
      id="galeria"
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
            Galeria
          </p>
          <h2
            className={`mt-3 font-serif text-4xl tracking-tight text-foreground md:text-6xl ${
              isInView ? "animate-fade-up animation-delay-200" : "opacity-0"
            }`}
          >
            <span className="text-balance">
              Nuestra <span className="italic">coleccion</span>
            </span>
          </h2>
        </div>
        <p
          className={`max-w-sm text-sm leading-relaxed text-muted-foreground ${
            isInView ? "animate-fade-up animation-delay-400" : "opacity-0"
          }`}
        >
          Una cuidada seleccion de proyectos que reflejan nuestra pasion por el
          diseno y la estetica visual.
        </p>
      </div>

      {/* Separator line */}
      <div
        className={`mb-12 h-px bg-border ${
          isInView ? "animate-line-grow animation-delay-400" : "opacity-0"
        }`}
      />

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-4">
        {galleryItems.map((item, index) => (
          <div
            key={item.title}
            className={`group relative overflow-hidden rounded-xl ${item.span} ${
              isInView
                ? `animate-scale-in`
                : "opacity-0"
            }`}
            style={{ animationDelay: `${(index + 2) * 150}ms` }}
          >
            <div className={`relative w-full ${item.aspect}`}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-foreground/0 transition-all duration-500 group-hover:bg-foreground/30" />
              {/* Content on hover */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 transition-all duration-500 group-hover:opacity-100">
                <p className="text-xs uppercase tracking-widest text-background/80">
                  {item.subtitle}
                </p>
                <h3 className="mt-1 font-serif text-xl text-background">
                  {item.title}
                </h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
