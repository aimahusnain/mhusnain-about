import { ContactCta } from '@/components/portfolio/contact-cta'
import { FeaturedProjects } from '@/components/portfolio/featured-projects'
import { HeroIntro } from '@/components/portfolio/hero-intro'
import { PrototypeCallout } from '@/components/portfolio/prototype-callout'
import { ServicesGrid } from '@/components/portfolio/services-grid'
import { StatsBar } from '@/components/portfolio/stats-bar'
import { TechStack } from '@/components/portfolio/tech-stack'

export default function Page() {
  return (
    <main className="grid w-full max-w-full gap-10 px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 xl:grid-cols-2 xl:items-start xl:gap-10">
      <div className="flex min-w-0 flex-col gap-8">
        <HeroIntro />
        <PrototypeCallout />
        <StatsBar />
        <ContactCta />
        <TechStack />
      </div>
      <div className="flex min-w-0 flex-col gap-8">
        <FeaturedProjects />
        <ServicesGrid />
      </div>
    </main>
  )
}
