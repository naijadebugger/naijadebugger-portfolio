import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

export function Section({
  id,
  label,
  title,
  intro,
  children,
  className,
}: {
  id: string
  label: string
  title: ReactNode
  intro?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('border-t border-border px-5 py-20 md:px-10 md:py-28', className)}
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-4">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span aria-hidden="true">/</span>
            {label}
          </p>
          <h2
            id={`${id}-title`}
            className="mt-4 font-serif text-4xl leading-[1.05] text-balance md:text-5xl"
          >
            {title}
          </h2>
          {intro ? (
            <p className="mt-4 max-w-xs leading-relaxed text-pretty text-muted-foreground">{intro}</p>
          ) : null}
        </Reveal>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  )
}

export function PlaceholderTag() {
  return (
    <span className="inline-flex items-center rounded-sm border border-dashed border-muted-foreground/50 px-1.5 py-0.5 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
      Placeholder
    </span>
  )
}
