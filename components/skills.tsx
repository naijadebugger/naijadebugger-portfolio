import { skills } from '@/lib/content'
import { Reveal } from './reveal'
import { Section } from './section'

export function Skills() {
  return (
    <Section
      id="skills"
      index="04"
      label="toolkit"
      tone="surface"
      title={
        <>
          What I use, <em className="text-muted-foreground">and what&apos;s next.</em>
        </>
      }
    >
      <div className="flex flex-col gap-16">
        <Reveal>
          <h3 className="border-b border-border pb-4 text-xs uppercase tracking-[0.22em] text-muted-foreground">
            {skills.current.label}
          </h3>
          <ul className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2 font-serif text-4xl leading-tight tracking-[-0.01em] md:text-5xl">
            {skills.current.items.map((item, i) => (
              <li key={item} className="flex items-baseline gap-4">
                <span className="transition-colors duration-300 hover:text-signal">{item}</span>
                {i < skills.current.items.length - 1 ? (
                  <span aria-hidden="true" className="text-2xl text-muted-foreground/50 md:text-3xl">
                    /
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <h3 className="flex items-center gap-3 border-b border-border pb-4 text-xs uppercase tracking-[0.22em] text-muted-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-signal animate-blink" />
            {skills.learning.label}
          </h3>
          <ul className="grid sm:grid-cols-2">
            {skills.learning.items.map((item, i) => (
              <li
                key={item}
                className="group flex items-baseline justify-between gap-4 border-b border-border py-5 sm:odd:pr-6 sm:even:border-l sm:even:pl-6"
              >
                <span className="font-serif text-2xl leading-snug transition-transform duration-500 group-hover:translate-x-1 md:text-3xl">
                  {item}
                </span>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
