/**
 * NaijaDebugger - Portfolio Content
 * Central source of truth for portfolio copy.
 *
 * Completed experience, ongoing programmes and personal initiatives
 * are distinguished in their descriptions.
 */

export const profile = {
  name: 'Chibuikem Victor Ugwu',
  firstName: 'Chibuikem',
  brand: 'NaijaDebugger',
  role: 'Frontend Developer | Exploring Backend Engineering & AI/ML',
  location: 'Enugu, Nigeria',
  email: 'cvictorugwu@gmail.com',

  introduction:
    'I am a Computer Science undergraduate at the University of Nigeria, Nsukka, interested in building useful software applications and understanding how technology can solve practical problems. My journey started with frontend development and is expanding into backend engineering and Artificial Intelligence and Machine Learning.',

  education: {
    degree: 'B.Sc. Computer Science',
    school: 'University of Nigeria, Nsukka',
    status: 'Year 3 (300 Level) Undergraduate',
    graduation: '2028 (Expected)',
  },

  bio: [
    'I am a Computer Science undergraduate at the University of Nigeria, Nsukka, with a growing interest in software engineering and building practical technology solutions.',

    'I previously worked as a Frontend Development Intern at Aid for Rural Education Access Initiative (AREAi), where I contributed to web development activities using modern frontend technologies.',

    'I am currently expanding my technical knowledge through the TS Academy Backend Development Programme and the Tech4Youth Advanced ICT Skills Training Programme, where I am exploring Artificial Intelligence and Machine Learning.',

    'Beyond technical development, I participate in developer communities, leadership programmes and initiatives focused on practical learning, collaboration and education.',
  ],

  interests: [
    'Software Engineering',
    'Frontend Development',
    'Backend Engineering',
    'Artificial Intelligence',
    'Machine Learning',
    'AI-powered Applications',
    'Cloud Computing',
    'Developer Communities',
  ],
}

export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Community', href: '#community' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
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
    title: 'NaijaDebugger Portfolio',
    summary:
      'My personal developer portfolio, bringing together my experience, projects, technical interests and ongoing development journey.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/naijadebugger/naijadebugger',
      },
    ],
  },
  {
    year: '2026',
    title: 'Creatorum',
    summary:
      'A frontend development project. Explore the repository to see the implementation and technologies used.',
    stack: ['Frontend Development', 'React', 'TypeScript'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/naijadebugger/creatorum',
      },
    ],
  },
  {
    year: '2026',
    title: 'Product CRUD REST API',
    summary:
      'A backend development exercise using Express.js to manage product records through create, read, update and delete operations. Uses in-memory storage.',
    stack: ['JavaScript', 'Node.js', 'Express.js', 'REST API'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/naijadebugger/backend-development-learning',
      },
    ],
  },
  {
    year: '2026',
    title: 'Machine Learning Practical Exercises',
    summary:
      'A collection of practical learning exercises exploring customer segmentation with K-Means, PCA, data preprocessing and a basic perceptron implementation.',
    stack: ['Python', 'NumPy', 'Machine Learning'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/naijadebugger/ai-ml-learning',
      },
    ],
  },
]

export type TimelineEntry = {
  period: string
  title: string
  org: string
  points: string[]
  placeholder?: boolean
}

export const experience: TimelineEntry[] = [
  {
    period: '2026',
    title: 'Frontend Development Intern',
    org: 'Aid for Rural Education Access Initiative (AREAi)',
    points: [
      'Contributed to frontend development activities on web application projects.',
      'Worked with React, JavaScript and TypeScript.',
      'Used HTML, CSS and Tailwind CSS within the frontend development workflow.',
      'Gained experience contributing to software development activities.',
    ],
  },
  {
    period: 'November 2026 – Present',
    title: 'Backend Development Trainee',
    org: 'TS Academy - Aurora Cohort',
    points: [
      'Expected graduation: February 10 2027.',
      'Currently undertaking structured backend development training.',
      'Learning server-side development with Node.js and Express.js.',
      'Practising REST API development and CRUD operations.',
      'Learning Git, GitHub and database fundamentals.',
      'Exploring MongoDB.',
    ],
  },
  {
    period: '2026 – Present',
    title: 'AI & Machine Learning Trainee',
    org: 'Tech4Youth initiative - TechQuest STEM Academy',
    points: [
      'Expected graduation: February 2027.',
      'Participating in the Advanced ICT Skills Training Programme under the AI and Machine Learning track.',
      'Exploring data preprocessing, data cleaning and missing-value handling.',
      'Practising K-Means clustering and Principal Component Analysis.',
      'Implemented a basic perceptron for an AND logic gate using Python and NumPy.',
    ],
  },
  {
    period: '2024 – Present',
    title: 'Computer Science Undergraduate',
    org: 'University of Nigeria, Nsukka',
    points: [
      'Expected graduation: 2028.',
      'Studying towards a Bachelor of Science degree in Computer Science.',
      'Currently in Year 3 (300 Level).',
    ],
  },
]

export const skills = {
  current: {
    label: 'Previously used / Working with',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Git',
      'GitHub',
    ],
  },

  learning: {
    label: 'Currently learning and exploring',
    items: [
      'Node.js',
      'Express.js',
      'REST API Development',
      'MongoDB Fundamentals',
      'Python',
      'NumPy',
      'Data Preprocessing',
      'K-Means Clustering',
      'Principal Component Analysis',
      'Machine Learning Fundamentals',
    ],
  },

  tools: {
    label: 'Tools and development environment',
    items: [
      'Visual Studio Code',
      'Postman',
      'Linux',
    ],
  },
}

export const community: TimelineEntry[] = [
  {
    period: '2026 – Present',
    title: 'Technical Lead',
    org: 'Google Developer Groups on Campus - UNN',
    points: [
      'Contribute to developer community activities and technical engagement.',
      'Participate in technology events and opportunities for student learning and collaboration.',
      'A member of the organising team for Nsukka edition of DevFest 2026.',
    ],
  },
  {
    period: '2026',
    title: 'Millennium Fellow',
    org: 'Millennium Fellowship - Class of 2026, Cohort B',
    points: [
      'Participated in the Millennium Fellowship with a focus on Sustainable Development Goal 4: Quality Education.',
      'Engaged with ideas around educational access, student development and practical learning opportunities.',
    ],
  },
  {
    period: 'In Development',
    title: 'Initiator / Lead',
    org: 'UNN Practical Systems Lab',
    points: [
      'Initiated a student-led effort to encourage practical learning and peer knowledge-sharing among Computer Science students.',
      'Developing the initiative around networking, Linux, databases and system administration.',
      'Working towards creating opportunities for practical exploration beyond classroom theory.',
    ],
  },
]

export const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/naijadebugger',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/chibuikem-victor-ugwu',
  },
  {
    label: 'X / Twitter',
    href: 'https://twitter.com/naijadebugger',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/naijadebugger',
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com/naijadebugger',
  },

]

export const leadership: TimelineEntry[] = [
  {
    period: '2026 – Present',
    title: 'Technical Lead',
    org: 'Google Developer Groups on Campus – UNN',
    points: [
      'Contribute to technical activities and engagement within the student developer community.',
      'Participate in organising technical learning opportunities and community activities.',
      'Worked as part of the organising team for DevFest Nsukka 2026.',
    ],
  },
  {
    period: 'In Development',
    title: 'Initiator / Lead',
    org: 'UNN Practical Systems Lab',
    points: [
      'Initiated a student-led initiative to encourage practical learning and peer knowledge-sharing among Computer Science students.',
      'Developing practical learning activities around networking, Linux, databases and system administration.',
      'Working towards creating opportunities for students to explore practical computing beyond classroom theory.',
    ],
  },
]


export type Certification = {
  title: string
  issuer: string
  year: string
  description?: string
  image?: string
  credentialUrl?: string
}

export const certifications: Certification[] = [
  // Add certificates when officially issued.
]
