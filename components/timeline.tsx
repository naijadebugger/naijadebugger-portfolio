import type { TimelineEntry } from '@/lib/content'
import { Reveal } from './reveal'
import { PlaceholderTag } from './section'

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="flex flex-col border-b border-border">
      {entries.map((entry, i) => (
        <li key={`${entry.title}-${i}`}>
          <Reveal delay={i * 90}>
            <article className="group grid gap-4 border-t border-border py-8 transition-colors duration-500 hover:border-border-strong md:grid-cols-7 md:gap-6 md:py-10">
              <p className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-muted-foreground md:col-span-2 md:items-start md:pt-1.5">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full border border-border-strong transition-colors duration-500 group-hover:border-signal group-hover:bg-signal"
                />
                {entry.period}
              </p>
              <div className="flex flex-col gap-3 md:col-span-5">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-medium leading-snug md:text-2xl">{entry.title}</h3>
                  {entry.placeholder ? <PlaceholderTag /> : null}
                </div>
                <p className="font-serif text-xl italic text-muted-foreground">{entry.org}</p>
                <ul className="mt-2 flex flex-col gap-2">
                  {entry.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-relaxed text-muted-foreground">
                      <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-border-strong" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
