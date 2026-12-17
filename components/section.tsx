import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

type Tone = 'base' | 'surface' | 'sunken'

const toneClass: Record<Tone, string> = {
  base: 'bg-background',
  surface: 'bg-surface',
  sunken: 'bg-sunken',
}

export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <p className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">
      <span className="tabular-nums text-signal">{index}</span>
      <span aria-hidden="true" className="h-px w-8 bg-border-strong" />
      {label}
    </p>
  )
}

export function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
  tone = 'base',
  layout = 'split',
}: {
  id: string
  index: string
  label: string
  title: ReactNode
  intro?: string
  children: ReactNode
  tone?: Tone
  layout?: 'split' | 'stacked'
}) {
  const heading = (
    <h2
      id={`${id}-title`}
      className="font-serif text-5xl leading-[0.95] tracking-[-0.02em] text-balance md:text-7xl"
    >
      {title}
    </h2>
  )

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('border-t border-border px-5 py-20 md:px-10 md:py-32', toneClass[tone])}
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionLabel index={index} label={label} />
        </Reveal>

        {layout === 'split' ? (
          <div className="mt-10 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-8">
            <Reveal className="flex flex-col gap-6 md:col-span-4" delay={60}>
              {heading}
              {intro ? (
                <p className="max-w-xs leading-relaxed text-pretty text-muted-foreground">{intro}</p>
              ) : null}
            </Reveal>
            <div className="md:col-span-7 md:col-start-6">{children}</div>
          </div>
        ) : (
          <>
            <div className="mt-10 grid gap-6 md:mt-16 md:grid-cols-12 md:items-end md:gap-8">
              <Reveal className="md:col-span-7" delay={60}>
                {heading}
              </Reveal>
              {intro ? (
                <Reveal className="md:col-span-4 md:col-start-9" delay={120}>
                  <p className="max-w-sm leading-relaxed text-pretty text-muted-foreground">{intro}</p>
                </Reveal>
              ) : null}
            </div>
            <div className="mt-12 md:mt-20">{children}</div>
          </>
        )}
      </div>
    </section>
  )
}

export function PlaceholderTag() {
  return (
    <span className="inline-flex items-center rounded-sm border border-dashed border-border-strong px-1.5 py-0.5 font-sans text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
      Placeholder
    </span>
  )
}
