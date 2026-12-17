import { ArrowUpRight } from 'lucide-react'
import { profile, socials } from '@/lib/content'
import { Reveal } from './reveal'

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-border px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span aria-hidden="true">/</span>contact
          </p>
          <h2
            id="contact-title"
            className="mt-6 max-w-4xl font-serif text-5xl leading-[1] text-balance md:text-7xl"
          >
            Open to internships, collaborations and good conversations.
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <a
            href={`mailto:${profile.email}`}
            className="group flex items-center justify-between gap-4 border-y border-border py-6 transition-colors hover:bg-accent md:px-2"
          >
            <span className="font-serif text-3xl break-all md:text-5xl">{profile.email}</span>
            <ArrowUpRight
              className="size-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:size-8"
              aria-hidden="true"
            />
          </a>
        </Reveal>

        <Reveal delay={160}>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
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
    <footer className="border-t border-border px-5 py-8 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <a href="#top" className="font-serif text-xl text-foreground">
          {profile.brand}
        </a>
        <p>
          {profile.name} · {profile.location}
        </p>
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  )
}
