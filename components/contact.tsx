import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { profile, socials } from '@/lib/content'
import { Reveal } from './reveal'
import { SectionLabel } from './section'

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-border bg-sunken px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-14 md:gap-20">
        <Reveal>
          <SectionLabel index="06" label="contact" />
          <h2
            id="contact-title"
            className="mt-10 max-w-5xl font-serif text-6xl leading-[0.92] tracking-[-0.03em] text-balance md:mt-16 md:text-8xl"
          >
            Open to internships, collaborations{' '}
            <em className="text-muted-foreground">and good conversations.</em>
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <a
            href={`mailto:${profile.email}`}
            className="group relative flex items-center justify-between gap-4 border-y border-border py-8 md:py-10"
          >
            <span
              aria-hidden="true"
              className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-signal transition-transform duration-700 ease-out group-hover:scale-x-100"
            />
            <span className="font-serif text-4xl tracking-[-0.02em] break-all transition-transform duration-500 group-hover:translate-x-2 md:text-6xl">
              {profile.email}
            </span>
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-border-strong transition-all duration-500 group-hover:rotate-45 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background md:size-16">
              <ArrowUpRight className="size-5 md:size-6" aria-hidden="true" />
            </span>
          </a>
        </Reveal>

        <Reveal delay={160} className="grid gap-8 md:grid-cols-12">
          <p className="text-sm leading-relaxed text-muted-foreground md:col-span-4">
            Based in {profile.location}. Studying at the {profile.education.school}.
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 md:col-span-6 md:col-start-7 md:justify-end">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground link-draw"
                >
                  {social.label}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-sunken px-5 py-8 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <a href="#top" className="flex items-baseline gap-1.5 font-serif text-2xl text-foreground">
          {profile.brand}
          <span aria-hidden="true" className="h-3.5 w-1.5 bg-signal" />
        </a>
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a
          href="#top"
          className="group inline-flex items-center gap-2 transition-colors hover:text-foreground"
        >
          Back to top
          <ArrowUp
            className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </footer>
  )
}
