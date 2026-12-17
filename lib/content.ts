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

export type ProjectState = 'in-progress' | 'completed' | 'ongoing'

export type ProjectLink = { label: string; href: string }

type BaseProject = {
  id: string
  title: string
  category: string
  year?: string
  status: { state: ProjectState; label: string }
  learning?: boolean
  context: string
  workedOn: string[]
  stack: string[]
  links: ProjectLink[]
}

export type Endpoint = { method: 'GET' | 'POST' | 'PATCH' | 'DELETE'; path: string; action: string }

export type Exercise = { title: string; detail: string }

export type Project =
  | (BaseProject & { layout: 'feature' })
  | (BaseProject & { layout: 'api'; endpoints: Endpoint[] })
  | (BaseProject & { layout: 'collection'; exercises: Exercise[] })

export const projects: Project[] = [
  {
    id: 'creatorum',
    layout: 'feature',
    title: 'Creatorum',
    category: 'Web application · Frontend',
    year: '2026',
    status: { state: 'in-progress', label: 'In progress' },
    context:
      'The frontend for a platform aimed at content creators: a public landing page, a dashboard for creators and a storefront view for their audience.',
    workedOn: [
      'Built the landing page, including a waitlist sign-up that saves entries to Supabase.',
      'Split the app into creator and audience views with React Router, including product, cart and checkout screens.',
      'Refactored forms to React Hook Form with Zod validation, and used TanStack Query and Zustand for data and state.',
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'TanStack Query',
      'Zustand',
      'React Hook Form',
      'Zod',
      'Supabase',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/naijadebugger/creatorum' },
      { label: 'Deployment', href: 'https://creatorum.vercel.app' },
    ],
  },
  {
    id: 'product-crud-api',
    layout: 'api',
    title: 'Product CRUD REST API',
    category: 'Backend · REST API',
    year: '2026',
    status: { state: 'completed', label: 'Completed exercise' },
    learning: true,
    context:
      'A backend learning exercise: a small REST API for managing products, written to understand routing, request handling and responses in Express.',
    workedOn: [
      'Implemented create, read, update and delete routes for products.',
      'Stored data in memory rather than a database, so it resets when the server restarts.',
      'Returned 404 responses for unknown product IDs and kept IDs from being overwritten on update.',
    ],
    endpoints: [
      { method: 'POST', path: '/api/products', action: 'Create' },
      { method: 'GET', path: '/api/products', action: 'List all' },
      { method: 'GET', path: '/api/products/:id', action: 'Read one' },
      { method: 'PATCH', path: '/api/products/:id', action: 'Update' },
      { method: 'DELETE', path: '/api/products/:id', action: 'Delete' },
    ],
    stack: ['JavaScript', 'Node.js', 'Express.js'],
    links: [
      { label: 'GitHub', href: 'https://github.com/naijadebugger/backend-development-learning' },
    ],
  },
  {
    id: 'ml-exercises',
    layout: 'collection',
    title: 'Machine Learning Practical Exercises',
    category: 'Machine learning · Python',
    status: { state: 'ongoing', label: 'Ongoing' },
    learning: true,
    context:
      'A collection of hands-on exercises I am working through to build a foundation in machine learning — from preparing data to clustering, dimensionality reduction and a first look at neural units.',
    workedOn: [],
    exercises: [
      { title: 'Data preprocessing', detail: 'Cleaning and preparing data before it is used for modelling.' },
      { title: 'K-Means clustering', detail: 'Segmenting customers into groups with K-Means.' },
      { title: 'PCA', detail: 'Reducing the dimensions of the Iris dataset with principal component analysis.' },
      { title: 'Perceptron', detail: 'A basic perceptron model that learns the AND logic gate.' },
    ],
    stack: ['Python', 'NumPy', 'Pandas', 'Scikit-learn'],
    links: [],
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
