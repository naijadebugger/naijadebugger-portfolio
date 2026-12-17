/**
 * All portfolio copy lives here so it can be updated without touching components.
 * Entries marked `placeholder: true` render a visible "Placeholder" tag —
 * replace them with real details (and set `placeholder` to false) before publishing.
 */

export const profile = {
  name: 'Chibuikem Victor Ugwu',
  firstName: 'Chibuikem',
  brand: 'NaijaDebugger',
  role: 'Frontend Developer',
  location: 'Nigeria',
  education: {
    degree: 'B.Sc. Computer Science',
    school: 'University of Nigeria, Nsukka',
    status: 'Year 3 undergraduate',
    expectedGraduation: '2028',
  },
  // TODO: replace with real contact details.
  email: 'hello@example.com',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Community', href: '#community' },
  { label: 'Contact', href: '#contact' },
]

export type Project = {
  year: string
  title: string
  summary: string
  stack: string[]
  links: { label: string; href: string }[]
  placeholder?: boolean
}

export const projects: Project[] = [
  {
    year: '2026',
    title: 'NaijaDebugger — Personal Portfolio',
    summary:
      'This site. An editorial, dark-themed portfolio built with reusable, typed components, responsive layouts and restrained motion.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    links: [],
  },
  {
    year: 'Year',
    title: 'Project title',
    summary:
      'One or two sentences on the problem, what you built and what you learned. Swap this for a real project.',
    stack: ['Stack', 'Goes', 'Here'],
    links: [],
    placeholder: true,
  },
  {
    year: 'Year',
    title: 'Project title',
    summary:
      'Describe a second project — ideally one that shows your move toward backend or AI/ML work.',
    stack: ['Stack', 'Goes', 'Here'],
    links: [],
    placeholder: true,
  },
]

export type TimelineEntry = {
  period: string
  title: string
  org: string
  points: string[]
  placeholder?: boolean
}

export type Role = {
  year: string
  type: string
  title: string
  org: string
  orgShort: string
  summary: string
  points: string[]
  stack: string[]
}

export const experience: Role[] = [
  {
    year: '2026',
    type: 'Internship',
    title: 'Frontend Development Intern',
    org: 'Aid for Rural Education Access Initiative',
    orgShort: 'AREAi',
    summary:
      'A frontend development internship working on the organisation’s web application projects.',
    points: [
      'Took part in frontend development on web application projects.',
      'Gained hands-on exposure to working with application APIs.',
      'Worked within a modern frontend development workflow.',
    ],
    stack: ['React', 'TypeScript', 'JavaScript', 'HTML', 'Tailwind CSS', 'Vite'],
  },
]

export const education: TimelineEntry[] = [
  {
    period: `Expected ${profile.education.expectedGraduation}`,
    title: profile.education.degree,
    org: profile.education.school,
    points: [
      `Currently in year 3, expected to graduate in ${profile.education.expectedGraduation}.`,
    ],
  },
]

export const directions = [
  'Frontend development and user interfaces',
  'Backend development and APIs',
  'Artificial intelligence and machine learning',
  'Software engineering and practical problem-solving',
]

export const skills = {
  current: {
    label: 'Working with',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Git'],
  },
  learning: {
    label: 'Currently learning',
    items: ['Backend development', 'APIs & databases', 'Python', 'Machine learning fundamentals'],
  },
}

export const community: TimelineEntry[] = [
  {
    period: 'Year',
    title: 'Role in community',
    org: 'Community or organisation',
    points: ['Describe a leadership role, event or community contribution.'],
    placeholder: true,
  },
  {
    period: 'Year',
    title: 'Role in community',
    org: 'Community or organisation',
    points: ['Add mentoring, volunteering or student leadership here.'],
    placeholder: true,
  },
]

// TODO: replace `href` values with your real profiles.
export const socials = [
  { label: 'GitHub', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'X / Twitter', href: '#' },
]
