import { education, experience, type Role } from '@/lib/content'
import { Reveal } from './reveal'
import { Timeline } from './timeline'

function RoleEntry({ role }: { role: Role }) {
  return (
    <article className="group grid gap-8 border-t border-border py-10 transition-colors duration-500 hover:border-border-strong md:grid-cols-7 md:gap-6 md:py-14">
      <div className="flex flex-row items-baseline justify-between gap-4 md:col-span-2 md:flex-col md:justify-start md:gap-3">
        <p className="font-serif text-4xl leading-none tracking-tight md:text-5xl">
          <span className="sr-only">Year: </span>
          {role.year}
        </p>
        <p className="flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-muted-foreground">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-signal transition-transform duration-500 group-hover:scale-150"
          />
          {role.type}
        </p>
      </div>

      <div className="flex flex-col gap-8 md:col-span-5">
        <header className="flex flex-col gap-3">
          <h3 className="text-balance font-serif text-3xl leading-tight tracking-tight md:text-4xl">
            {role.title}
          </h3>
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-serif text-xl italic leading-snug text-muted-foreground">
            <span>{role.org}</span>
            <abbr
              title={role.org}
              className="rounded-sm border border-border px-1.5 py-0.5 font-sans text-xs not-italic uppercase tracking-[0.16em] no-underline transition-colors duration-500 group-hover:border-border-strong group-hover:text-foreground"
            >
              {role.orgShort}
            </abbr>
          </p>
        </header>

        <p className="max-w-prose text-pretty leading-relaxed text-foreground/85">{role.summary}</p>

        <ul className="flex flex-col gap-3">
          {role.points.map((point) => (
            <li key={point} className="flex gap-4 leading-relaxed text-muted-foreground">
              <span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-border-strong" />
              {point}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-3 border-t border-border pt-6">
          <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Tools used</p>
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2" aria-label="Tools used">
            {role.stack.map((tool, i) => (
              <li key={tool} className="flex items-center gap-3 text-sm text-foreground">
                {tool}
                {i < role.stack.length - 1 ? (
                  <span aria-hidden="true" className="text-border-strong">
                    /
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

export function Experience() {
  return (
    <div className="flex flex-col gap-16 md:gap-20">
      <ol className="flex flex-col border-b border-border">
        {experience.map((role, i) => (
          <li key={`${role.org}-${role.title}`}>
            <Reveal delay={i * 90}>
              <RoleEntry role={role} />
            </Reveal>
          </li>
        ))}
      </ol>

      <div className="flex flex-col gap-6">
        <h3 className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Education</h3>
        <Timeline entries={education} />
      </div>
    </div>
  )
}
