export function MarqueeBanner() {
  const words = [
    "ARQUITECTURA",
    "INTERIORISMO",
    "FOTOGRAFIA",
    "ARTE",
    "TEXTURAS",
    "COMPOSICION",
    "ESPACIO",
    "LUZ",
  ]

  return (
    <section className="overflow-hidden border-y border-border bg-primary py-5">
      <div className="animate-marquee flex w-max gap-8">
        {[...words, ...words, ...words, ...words].map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="flex items-center gap-8 text-sm font-medium uppercase tracking-[0.3em] text-primary-foreground"
          >
            {word}
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          </span>
        ))}
      </div>
    </section>
  )
}
