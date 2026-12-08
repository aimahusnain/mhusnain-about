import { stats } from '@/lib/portfolio-data'

export function StatsBar() {
  return (
    <section aria-label="Key figures" className="grid grid-cols-2 gap-x-4 gap-y-6 border-y border-border py-6 sm:gap-y-0">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex min-w-0 flex-col gap-2 sm:border-l sm:border-border sm:px-4 sm:first:border-l-0 sm:first:pl-0"
        >
          <p className="font-display text-4xl leading-none text-primary md:text-5xl">{stat.value}</p>
          <p className="font-mono text-[11px] uppercase leading-snug tracking-wide text-muted-foreground">
            {stat.label}
          </p>
        </div>
      ))}
    </section>
  )
}
