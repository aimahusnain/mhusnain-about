import { Box, Check } from 'lucide-react'
import { prototypePoints } from '@/lib/portfolio-data'

export function PrototypeCallout() {
  return (
    <section
      aria-labelledby="prototype-title"
      className="flex flex-col gap-6 border border-dashed border-border bg-card p-6 text-card-foreground md:flex-row md:items-center md:gap-8 md:p-8"
    >
      <div className="flex min-w-0 flex-1 items-center gap-5">
        <Box aria-hidden="true" className="size-12 shrink-0 text-primary" strokeWidth={1.5} />
        <h3 id="prototype-title" className="font-display text-2xl uppercase leading-tight sm:text-3xl">
          I will create a prototype of your project
          <span className="block text-primary">before you place any order.</span>
        </h3>
      </div>
      <ul className="flex shrink-0 flex-col gap-3 font-mono text-sm md:border-l md:border-border md:pl-8">
        {prototypePoints.map((point) => (
          <li key={point} className="flex items-center gap-3">
            <Check aria-hidden="true" className="size-4 shrink-0" />
            {point}
          </li>
        ))}
      </ul>
    </section>
  )
}
