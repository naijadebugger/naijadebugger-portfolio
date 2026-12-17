import type { TimelineEntry } from '@/lib/content'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { PlaceholderTag } from './section'

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="flex flex-col">
      {entries.map((entry, i) => (
        <li key={`${entry.title}-${i}`}>
          <Reveal delay={i * 80}>
            <article
              className={cn(
                'grid gap-3 border-b border-border py-8 first:pt-0 md:grid-cols-8 md:gap-6',
                entry.placeholder && 'opacity-70',
              )}
            >
              <p className="text-sm text-muted-foreground md:col-span-2 md:pt-1">{entry.period}</p>
              <div className="flex flex-col gap-3 md:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-medium leading-snug">{entry.title}</h3>
                  {entry.placeholder ? <PlaceholderTag /> : null}
                </div>
                <p className="font-serif text-xl italic text-muted-foreground">{entry.org}</p>
                <ul className="flex flex-col gap-2">
                  {entry.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-relaxed text-muted-foreground">
                      <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-muted-foreground" />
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
