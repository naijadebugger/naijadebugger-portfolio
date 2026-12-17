import { About } from '@/components/about'
import { Contact, SiteFooter } from '@/components/contact'
import { Hero } from '@/components/hero'
import { Section } from '@/components/section'
import { SiteHeader } from '@/components/site-header'
import { Skills } from '@/components/skills'
import { Timeline } from '@/components/timeline'
import { Work } from '@/components/work'
import { community, experience } from '@/lib/content'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Work />
        <Section
          id="experience"
          label="experience"
          title="Experience & education"
          intro="Where I've worked and studied."
        >
          <Timeline entries={experience} />
        </Section>
        <Skills />
        <Section
          id="community"
          label="community"
          title={
            <>
              Community <em className="text-muted-foreground">& leadership</em>
            </>
          }
          intro="Roles, events and the people I learn alongside."
        >
          <Timeline entries={community} />
        </Section>
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
