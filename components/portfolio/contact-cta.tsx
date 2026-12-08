import { ArrowButton } from '@/components/portfolio/arrow-button'
import { contactEmailHref } from '@/lib/portfolio-data'

export function ContactCta() {
  return (
    <section
      aria-labelledby="contact-cta-title"
      className="flex flex-col gap-8 bg-primary p-6 text-primary-foreground md:p-8"
    >
      <div className="grid gap-6 md:grid-cols-2 md:items-center md:gap-8">
        <h2 id="contact-cta-title" className="font-display text-4xl uppercase leading-[0.95] sm:text-5xl">
          Have a free project in mind?
          <span className="block">Let&apos;s discuss it.</span>
        </h2>
        <div className="flex flex-col gap-5 font-mono text-sm leading-relaxed">
          <p>
            Share your idea. I&apos;ll understand your goals and build a prototype for you to review before we move
            forward.
          </p>
          <ArrowButton href={contactEmailHref} tone="dark" className="self-start">
            Contact me now
          </ArrowButton>
        </div>
      </div>
    </section>
  )
}
