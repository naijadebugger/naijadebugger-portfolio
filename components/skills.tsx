import { skills } from '@/lib/content'
import { Reveal } from './reveal'
import { Section } from './section'

export function Skills() {
  const groups = [skills.current, skills.learning]

  return (
    <Section
      id="skills"
      label="toolkit"
      title={
        <>
          What I use, <em className="text-muted-foreground">and what&apos;s next.</em>
        </>
      }
    >
      <div className="grid gap-12 sm:grid-cols-2 sm:gap-8">
        {groups.map((group, gi) => (
          <Reveal key={group.label} delay={gi * 100}>
            <h3 className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {gi === 1 ? (
                <span aria-hidden="true" className="size-1.5 rounded-full bg-foreground animate-blink" />
              ) : null}
              {group.label}
            </h3>
            <ul className="mt-6 flex flex-col">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="border-b border-border py-3 font-serif text-2xl leading-snug transition-[padding] duration-300 hover:pl-2 md:text-3xl"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
