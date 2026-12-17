import { ArrowUpRight, Code2 } from 'lucide-react'
import type { Project, ProjectLink, ProjectState } from '@/lib/content'
import { cn } from '@/lib/utils'

type Narrow<L extends Project['layout']> = Extract<Project, { layout: L }>

const stateDot: Record<ProjectState, string> = {
  'in-progress': 'bg-signal',
  completed: 'bg-foreground',
  ongoing: 'border border-signal bg-transparent',
}

export function StatusBadge({ state, label }: { state: ProjectState; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-sm border border-border-strong px-2.5 py-1 text-[11px] uppercase tracking-[0.16em] text-foreground">
      <span aria-hidden="true" className={cn('size-1.5 rounded-full', stateDot[state])} />
      {label}
    </span>
  )
}

function LearningTag() {
  return (
    <span className="inline-flex items-center rounded-sm border border-dashed border-border-strong px-2.5 py-1 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
      Learning project
    </span>
  )
}

function Meta({ project, index }: { project: Project; index: number }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <span className="font-serif text-2xl italic leading-none tabular-nums text-muted-foreground transition-colors duration-500 group-hover:text-signal">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
        {project.category}
        {project.year ? <span className="tabular-nums">{` · ${project.year}`}</span> : null}
      </span>
      <span className="flex flex-wrap items-center gap-2 md:ml-auto">
        {project.learning ? <LearningTag /> : null}
        <StatusBadge {...project.status} />
      </span>
    </div>
  )
}

function Title({ children, size = 'lg' }: { children: React.ReactNode; size?: 'xl' | 'lg' }) {
  return (
    <h3
      className={cn(
        'font-serif leading-[0.92] tracking-[-0.03em] text-balance transition-transform duration-500 ease-out group-hover:translate-x-2',
        size === 'xl' ? 'text-6xl sm:text-7xl md:text-[9rem]' : 'text-4xl md:text-6xl',
      )}
    >
      {children}
    </h3>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">{children}</p>
}

function WorkedOn({ items }: { items: string[] }) {
  return (
    <div className="flex flex-col gap-4">
      <Label>What I worked on</Label>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex gap-4 leading-relaxed text-pretty text-muted-foreground">
            <span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-border-strong" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Stack({ items }: { items: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      <Label>Built with</Label>
      <ul className="flex flex-wrap gap-2" aria-label="Technologies">
        {items.map((tech) => (
          <li
            key={tech}
            className="rounded-sm border border-border px-2.5 py-1 text-sm text-foreground transition-colors duration-300 hover:border-border-strong"
          >
            {tech}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Links({ links, title }: { links: ProjectLink[]; title: string }) {
  if (links.length === 0) return null
  return (
    <div className="flex flex-wrap gap-3">
      {links.map((link) => {
        const isGithub = link.href.includes('github.com')
        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className={cn(
              'group/link inline-flex items-center gap-2 rounded-sm px-4 py-2.5 text-sm transition-colors duration-300',
              isGithub
                ? 'bg-foreground text-background hover:bg-foreground/85'
                : 'border border-border-strong text-foreground hover:border-foreground',
            )}
          >
            {isGithub ? <Code2 className="size-4" aria-hidden="true" /> : null}
            {link.label}
            <span className="sr-only">{` — ${title} (opens in a new tab)`}</span>
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        )
      })}
    </div>
  )
}

function CardShell({ children }: { children: React.ReactNode }) {
  return (
    <article className="group relative flex flex-col gap-10 border-t border-border py-12 md:gap-14 md:py-20">
      <span
        aria-hidden="true"
        className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-signal transition-transform duration-700 ease-out group-hover:scale-x-100"
      />
      {children}
    </article>
  )
}

export function FeatureProject({ project, index }: { project: Narrow<'feature'>; index: number }) {
  return (
    <CardShell>
      <Meta project={project} index={index} />
      <Title size="xl">{project.title}</Title>
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="flex flex-col gap-8 md:col-span-5">
          <p className="text-lg leading-relaxed text-pretty text-foreground md:text-xl">{project.context}</p>
          <Links links={project.links} title={project.title} />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <WorkedOn items={project.workedOn} />
        </div>
      </div>
      <Stack items={project.stack} />
    </CardShell>
  )
}

const methodTone: Record<string, string> = {
  GET: 'text-muted-foreground',
  POST: 'text-signal',
  PATCH: 'text-foreground',
  DELETE: 'text-foreground',
}

export function ApiProject({ project, index }: { project: Narrow<'api'>; index: number }) {
  return (
    <CardShell>
      <Meta project={project} index={index} />
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="flex flex-col gap-8 md:col-span-6">
          <Title>{project.title}</Title>
          <p className="leading-relaxed text-pretty text-foreground">{project.context}</p>
          <WorkedOn items={project.workedOn} />
          <Stack items={project.stack} />
          <Links links={project.links} title={project.title} />
        </div>

        <figure className="flex flex-col self-start rounded-sm border border-border bg-background md:col-span-5 md:col-start-8">
          <figcaption className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
            <Label>Endpoints</Label>
            <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">In-memory</span>
          </figcaption>
          <table className="w-full text-left text-sm">
            <caption className="sr-only">{`API endpoints for ${project.title}`}</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Method</th>
                <th scope="col">Path</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {project.endpoints.map((ep) => (
                <tr
                  key={`${ep.method}-${ep.path}`}
                  className="border-b border-border transition-colors duration-300 last:border-b-0 hover:bg-accent/50"
                >
                  <td
                    className={cn(
                      'w-20 py-3.5 pl-5 text-xs font-medium uppercase tracking-[0.12em]',
                      methodTone[ep.method],
                    )}
                  >
                    {ep.method}
                  </td>
                  <td className="break-all py-3.5 pr-3 tabular-nums text-foreground">{ep.path}</td>
                  <td className="hidden py-3.5 pr-5 text-right text-muted-foreground sm:table-cell">{ep.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      </div>
    </CardShell>
  )
}

export function CollectionProject({ project, index }: { project: Narrow<'collection'>; index: number }) {
  return (
    <CardShell>
      <Meta project={project} index={index} />
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <Title>{project.title}</Title>
        </div>
        <p className="leading-relaxed text-pretty text-foreground md:col-span-5 md:self-end">{project.context}</p>
      </div>

      <div className="flex flex-col gap-4">
        <Label>Exercises</Label>
        <ol className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {project.exercises.map((ex, i) => (
            <li
              key={ex.title}
              className="flex flex-col gap-6 border-b border-r border-border p-6 transition-colors duration-500 hover:bg-accent/40"
            >
              <span className="text-xs tabular-nums text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
              <div className="flex flex-col gap-2">
                <h4 className="font-serif text-2xl leading-tight">{ex.title}</h4>
                <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{ex.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <Stack items={project.stack} />
        <Links links={project.links} title={project.title} />
      </div>
    </CardShell>
  )
}
