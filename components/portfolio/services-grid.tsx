import { services } from '@/lib/portfolio-data'

export function ServicesGrid() {
  return (
    <section aria-labelledby="services-title" className="flex flex-col gap-5 border border-border bg-card p-6">
      <h2 id="services-title" className="font-display text-2xl uppercase sm:text-3xl">
        What I can do for you
      </h2>
      <ul className="grid grid-cols-2 gap-px bg-border sm:grid-cols-3 xl:grid-cols-6">
        {services.map(({ title, description, icon: Icon }) => (
          <li key={title} className="flex flex-col items-center gap-3 bg-card p-4 text-center">
            <Icon aria-hidden="true" className="size-6 text-primary" strokeWidth={1.5} />
            <h3 className="font-mono text-xs font-bold uppercase leading-snug">{title}</h3>
            <p className="font-mono text-[11px] leading-relaxed text-muted-foreground">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
