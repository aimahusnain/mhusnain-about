import Image from 'next/image'
import { CodeXml } from 'lucide-react'
import { ContactPanel } from '@/components/portfolio/contact-panel'

export function HeroIntro() {
  return (
    <section aria-labelledby="hero-title" className="animate-rise flex flex-col gap-6">
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
        <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
        Available for new projects
      </p>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_15rem] xl:items-start">
        <div className="@container flex min-w-0 flex-col gap-5">
          <div className="flex flex-col">
            <p className="font-display text-5xl uppercase leading-none text-primary md:text-6xl">Hi, I&apos;m</p>
            <div className="flex items-start gap-[0.12em] font-display text-[15cqw] leading-[0.9]">
              <Image
                src="/images/profile.png"
                alt="Portrait of Husnain"
                width={786}
                height={786}
                sizes="(min-width: 1280px) 410px, 90vw"
                className="aspect-square h-[0.9em] w-[0.9em] shrink-0 border border-border object-cover object-[50%_45%]"
              />
              <h1 id="hero-title" className="uppercase text-foreground">
                Husnain
              </h1>
            </div>
          </div>

          <p className="flex items-stretch self-start">
            <span className="flex items-center bg-primary px-4 py-2 font-mono text-sm uppercase text-primary-foreground">
              Founder of
            </span>
            <span className="flex items-center gap-2 border border-l-0 border-border px-4 py-2 font-display text-xl uppercase">
              Devkins
              <CodeXml aria-hidden="true" className="size-4 text-primary" />
            </span>
          </p>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <ContactPanel />
        </div>
      </div>

      <h2 className="font-display text-[clamp(2.5rem,4.6vw,4.5rem)] uppercase leading-[0.95] text-foreground">
        <span className="block">I turn ideas into</span>
        <span className="block text-primary">working products.</span>
      </h2>

      <p className="max-w-xl font-mono text-sm leading-relaxed text-muted-foreground md:text-base">
        Full-stack developer, automation expert and problem solver. I build modern websites, mobile apps,
        automation systems and game experiences that help businesses grow.
      </p>
    </section>
  )
}
