import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/content'
import { Reveal } from './reveal'
import { PlaceholderTag, Section } from './section'

export function Work() {
  return (
    <Section
      id="work"
      index="02"
      label="work"
      tone="surface"
      layout="stacked"
      title={
        <>
          Selected <em className="text-muted-foreground">work</em>
        </>
      }
      intro="A small, honest selection — things I have built, and space for what comes next."
    >
      <ol className="flex flex-col border-b border-border">
        {projects.map((project, i) => (
          <li key={`${project.title}-${i}`}>
            <Reveal delay={i * 90}>
              <article className="group relative grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-6 border-t border-border py-10 transition-colors duration-500 hover:bg-accent/40 md:grid-cols-12 md:gap-x-8 md:px-4 md:py-14">
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-signal transition-transform duration-700 ease-out group-hover:scale-x-100"
                />

                <p className="font-serif text-2xl italic leading-none tabular-nums text-muted-foreground transition-colors duration-500 group-hover:text-signal md:col-span-1 md:text-3xl">
                  {String(i + 1).padStart(2, '0')}
                </p>

                <div className="flex flex-col gap-5 md:col-span-7">
                  <div className="flex flex-wrap items-start gap-3">
                    <h3 className="font-serif text-4xl leading-[0.95] tracking-[-0.02em] text-balance transition-transform duration-500 ease-out group-hover:translate-x-2 md:text-6xl">
                      {project.title}
                    </h3>
                    {project.placeholder ? <PlaceholderTag /> : null}
                  </div>
                  <p className="max-w-lg leading-relaxed text-pretty text-muted-foreground">
                    {project.summary}
                  </p>
                </div>

                <div className="col-start-2 flex flex-col gap-6 md:col-span-4 md:col-start-9 md:items-end md:justify-between md:text-right">
                  <dl className="flex flex-col gap-3 text-sm">
                    <div className="flex gap-3 md:justify-end">
                      <dt className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Year</dt>
                      <dd className="tabular-nums">{project.year}</dd>
                    </div>
                    <div className="flex flex-col gap-2 md:items-end">
                      <dt className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Stack</dt>
                      <dd>
                        <ul className="flex flex-wrap gap-x-3 gap-y-1 md:justify-end" aria-label="Tech stack">
                          {project.stack.map((tech, ti) => (
                            <li key={`${tech}-${ti}`} className="flex items-center gap-3">
                              {ti > 0 ? (
                                <span aria-hidden="true" className="text-muted-foreground">
                                  /
                                </span>
                              ) : null}
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  </dl>

                  {project.links.length > 0 ? (
                    <div className="flex flex-wrap gap-4 md:justify-end">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-sm link-draw"
                        >
                          {link.label}
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="hidden size-12 items-center justify-center rounded-full border border-border-strong text-muted-foreground transition-all duration-500 group-hover:rotate-45 group-hover:border-foreground group-hover:text-foreground md:inline-flex"
                    >
                      <ArrowUpRight className="size-5" />
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
