import type { ReactNode } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { profile } from '@/lib/content'
import { cn } from '@/lib/utils'
import { LocalTime } from './local-time'

function MaskLine({
  children,
  delay,
  className,
}: {
  children: ReactNode
  delay: number
  className?: string
}) {
  return (
    <span className={cn('-mb-[0.12em] block overflow-hidden pr-[0.06em] pb-[0.22em]', className)}>
      <span className="block animate-mask-rise" style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  )
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="flex min-h-[100svh] flex-col px-5 pb-10 pt-24 md:px-10 md:pb-14 md:pt-28"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-14">
        <div
          className="grid grid-cols-2 gap-y-3 border-b border-border pb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground animate-rise md:grid-cols-12"
          style={{ animationDelay: '50ms' }}
        >
          <p className="md:col-span-4">{profile.role}</p>
          <p className="text-right md:col-span-4 md:text-left">{profile.location}</p>
          <p className="col-span-2 md:col-span-4 md:text-right">
            <LocalTime />
          </p>
        </div>

        <h1
          id="hero-title"
          className="font-serif text-[22.5vw] leading-[0.84] tracking-[-0.035em] md:text-[16.5vw] 2xl:text-[15rem]"
        >
          <MaskLine delay={150}>Chibuikem</MaskLine>{' '}
          <span className="flex flex-wrap md:justify-end md:gap-x-[0.22em]">
            <MaskLine delay={270} className="pl-[0.55em] md:pl-0">
              Victor
            </MaskLine>{' '}
            <MaskLine delay={390} className="ml-auto md:ml-0">
              <em className="text-muted-foreground">Ugwu</em>
            </MaskLine>
          </span>
        </h1>

        <div className="relative grid gap-10 pt-8 md:grid-cols-12 md:gap-8">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-border-strong animate-draw"
            style={{ animationDelay: '500ms' }}
          />

          <p
            className="flex items-center gap-2 text-sm text-muted-foreground animate-rise md:col-span-3"
            style={{ animationDelay: '560ms' }}
          >
            <span className="font-serif text-lg italic">a.k.a.</span>
            <span className="text-foreground">{profile.brand}</span>
            <span aria-hidden="true" className="h-4 w-2 bg-signal animate-blink" />
          </p>

          <p
            className="text-lg leading-relaxed text-pretty md:col-span-5 md:col-start-4 md:text-xl"
            style={{ animationDelay: '640ms' }}
          >
            <span className="block animate-rise" style={{ animationDelay: '640ms' }}>
              I build careful, responsive interfaces for the web — and I&apos;m now working my way down
              the stack into backend systems and AI/ML. Computer Science undergraduate at the{' '}
              {profile.education.school}.
            </span>
          </p>

          <div
            className="flex flex-col gap-3 animate-rise sm:flex-row md:col-span-4 md:col-start-9 md:flex-col md:items-stretch md:justify-end lg:flex-row lg:items-end"
            style={{ animationDelay: '740ms' }}
          >
            <a
              href="#work"
              className="group inline-flex flex-1 items-center justify-between gap-6 whitespace-nowrap rounded-md bg-primary px-5 py-4 text-sm font-medium text-primary-foreground transition-colors duration-300 hover:bg-signal"
            >
              View selected work
              <ArrowDownRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="group inline-flex flex-1 items-center justify-between gap-6 whitespace-nowrap rounded-md border border-border-strong px-5 py-4 text-sm font-medium transition-colors duration-300 hover:border-foreground hover:bg-accent"
            >
              Get in touch
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
