'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, profile } from '@/lib/content'
import { cn } from '@/lib/utils'

const observedIds = ['top', 'about', 'work', 'experience', 'skills', 'community', 'contact']

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const id of observedIds) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500',
        scrolled || open ? 'border-border bg-background/85 backdrop-blur-md' : 'border-transparent',
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10"
      >
        <a href="#top" className="flex items-baseline gap-1.5" onClick={() => setOpen(false)}>
          <span className="font-serif text-2xl leading-none tracking-[-0.01em]">{profile.brand}</span>
          <span aria-hidden="true" className="h-4 w-2 translate-y-0.5 bg-signal animate-blink" />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors duration-300',
                    isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'size-1 rounded-full bg-signal transition-all duration-300',
                      isActive ? 'opacity-100' : 'w-0 opacity-0',
                    )}
                  />
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          className="-mr-2 inline-flex size-10 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] border-t border-border bg-background px-5 md:hidden"
      >
        <ul className="flex flex-col pt-4">
          {navLinks.map((link, i) => (
            <li key={link.href} className="border-b border-border">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 py-5 font-serif text-5xl tracking-[-0.02em]"
              >
                <span className="font-sans text-xs tabular-nums text-signal">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="pt-8 text-sm text-muted-foreground">
          {profile.name} · {profile.location}
        </p>
      </div>
    </header>
  )
}
