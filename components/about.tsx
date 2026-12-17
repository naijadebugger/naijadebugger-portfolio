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
    <Section id="about" label="about" title={<>The person behind the handle.</>}>
      <div className="flex flex-col gap-12">
        <Reveal>
          <div className="flex flex-col gap-6 text-lg leading-relaxed text-pretty md:text-xl">
            <p>
              I&apos;m <strong className="font-medium">{profile.name}</strong>, a frontend developer
              and third-year Computer Science student at the {profile.education.school}.{' '}
              <span className="text-muted-foreground">
                NaijaDebugger is the name I build and write under — a personal developer identity, not
                a company or an agency.
              </span>
            </p>
            <p className="text-muted-foreground">
              My work so far has centred on the frontend: turning designs into accessible, responsive
              interfaces and caring about the details people feel but rarely notice. I&apos;m now
              deliberately expanding into backend development and AI/ML, so I can understand — and
              build — the whole system, not just the surface.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <figure className="grid gap-6 sm:grid-cols-5">
            <div
              role="img"
              aria-label="Portrait placeholder — replace with a photo of Chibuikem Victor Ugwu"
              className="relative flex aspect-[4/5] items-end overflow-hidden rounded-md border border-border bg-card p-4 sm:col-span-2"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center font-serif text-8xl text-muted-foreground/30"
              >
                CVU
              </span>
              <span className="relative text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Portrait — add photo
              </span>
            </div>
            <dl className="flex flex-col sm:col-span-3">
              {facts.map((fact) => (
                <div
                  key={fact.term}
                  className="flex flex-col gap-1 border-b border-border py-4 first:pt-0 sm:flex-row sm:gap-6"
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
