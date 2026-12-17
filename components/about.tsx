import { profile } from '@/lib/content'
import { Reveal } from './reveal'
import { Section } from './section'

const facts = [
  { term: 'Name', detail: profile.name },
  { term: 'Goes by', detail: profile.brand },
  { term: 'Studying', detail: `${profile.education.degree}, ${profile.education.school}` },
  { term: 'Status', detail: profile.education.status },
  { term: 'Based in', detail: profile.location },
]

export function About() {
  return (
    <Section id="about" index="01" label="about" title={<>The person behind the handle.</>}>
      <div className="flex flex-col gap-14 md:gap-20">
        <Reveal className="flex flex-col gap-8">
          <p className="font-serif text-3xl leading-[1.15] tracking-[-0.01em] text-pretty md:text-[2.75rem]">
            I&apos;m {profile.name}, a frontend developer and third-year Computer Science student at the{' '}
            {profile.education.school}.{' '}
            <span className="text-muted-foreground">
              NaijaDebugger is the name I build and write under — a personal developer identity, not a
              company or an agency.
            </span>
          </p>
          <p className="max-w-xl leading-relaxed text-pretty text-muted-foreground md:ml-auto md:text-lg">
            My work so far has centred on the frontend: turning designs into accessible, responsive
            interfaces and caring about the details people feel but rarely notice. I&apos;m now
            deliberately expanding into backend development and AI/ML, so I can understand — and build
            — the whole system, not just the surface.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <figure className="grid gap-8 sm:grid-cols-12 sm:gap-6">
            <div
              role="img"
              aria-label="Portrait placeholder — replace with a photo of Chibuikem Victor Ugwu"
              className="group relative flex aspect-[4/5] items-end overflow-hidden rounded-md border border-border bg-card p-4 sm:col-span-5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center font-serif text-8xl italic text-muted-foreground/25 transition-transform duration-700 group-hover:scale-105"
              >
                CVU
              </span>
              <span className="relative flex w-full items-center justify-between text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                <span>Portrait</span>
                <span>Add photo</span>
              </span>
            </div>
            <dl className="flex flex-col border-t border-border sm:col-span-7">
              {facts.map((fact) => (
                <div
                  key={fact.term}
                  className="group flex flex-col gap-1 border-b border-border py-4 transition-colors duration-300 hover:border-border-strong sm:flex-row sm:gap-6"
                >
                  <dt className="w-24 shrink-0 text-xs uppercase tracking-[0.16em] text-muted-foreground sm:pt-1">
                    {fact.term}
                  </dt>
                  <dd className="leading-relaxed">{fact.detail}</dd>
                </div>
              ))}
            </dl>
          </figure>
        </Reveal>
      </div>
    </Section>
  )
}
