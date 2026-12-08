import Image from 'next/image'
import { techGroups } from '@/lib/portfolio-data'

export function TechStack() {
  return (
    <section aria-labelledby="tech-title" className="flex flex-col gap-6">
      <h2 id="tech-title" className="font-display text-2xl uppercase sm:text-3xl">
        Technologies &amp; tools I work with
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-2">
        {techGroups.map((group) => (
          <div key={group.title} className="flex flex-col gap-3">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{group.title}</h3>
            <ul className="flex flex-wrap gap-x-3 gap-y-4">
              {group.items.map((item) => (
                <li key={item.name} className="flex w-14 flex-col items-center gap-1.5 text-center">
                  <span className="flex size-11 items-center justify-center border border-border bg-card">
                    {item.icon ? (
                      <Image src={item.icon} alt="" width={32} height={32} className="size-7 object-contain" />
                    ) : (
                      <span aria-hidden="true" className="font-display text-sm text-primary">
                        {item.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </span>
                  <span className="font-mono text-[10px] leading-tight text-muted-foreground">{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
