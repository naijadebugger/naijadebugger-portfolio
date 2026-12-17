import { projects, type Project } from '@/lib/content'
import { ApiProject, CollectionProject, FeatureProject, StatusBadge } from './project-cards'
import { Reveal } from './reveal'
import { Section } from './section'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  switch (project.layout) {
    case 'feature':
      return <FeatureProject project={project} index={index} />
    case 'api':
      return <ApiProject project={project} index={index} />
    case 'collection':
      return <CollectionProject project={project} index={index} />
  }
}

export function Work() {
  return (
    <Section
      id="work"
      index="02"
      label="work"
      tone="surface"
      layout="stacked"
      title={
        <>
          Selected <em className="text-muted-foreground">work</em>
        </>
      }
      intro="One web application in progress, and the learning projects behind my move into backend and machine learning."
    >
      <nav aria-label="Projects at a glance" className="mb-4 md:mb-8">
        <ol className="grid border-t border-border md:grid-cols-3">
          {projects.map((project, i) => (
            <li key={project.id} className="border-b border-border md:border-b-0 md:border-r md:last:border-r-0">
              <a
                href={`#project-${project.id}`}
                className="group flex h-full flex-col gap-4 py-5 transition-colors duration-300 hover:bg-accent/40 md:px-5 md:first:pl-0"
              >
                <span className="flex items-baseline gap-3">
                  <span className="text-xs tabular-nums text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-serif text-xl leading-tight text-balance transition-transform duration-300 group-hover:translate-x-1">
                    {project.title}
                  </span>
                </span>
                <span className="pl-7">
                  <StatusBadge {...project.status} />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <ol className="flex flex-col border-b border-border">
        {projects.map((project, i) => (
          <li key={project.id} id={`project-${project.id}`} className="scroll-mt-20">
            <Reveal delay={60}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
