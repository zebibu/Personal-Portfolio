/**
 * SKILLS — edit freely. Only list technologies you genuinely use.
 * `note` is a short, honest line about how you use it (shown on hover/focus).
 */

export type Skill = { name: string; note: string }
export type SkillGroup = {
  id: string
  title: string
  description: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Component-driven interfaces that are fast, accessible and responsive.',
    skills: [
      { name: 'React', note: 'Component architecture, hooks, context and state management.' },
      { name: 'Next.js', note: 'File-based routing, server rendering and SEO-friendly pages.' },
      { name: 'TypeScript', note: 'Typed props, API contracts and safer refactoring.' },
      { name: 'JavaScript', note: 'Modern ES features, async patterns and the DOM.' },
      { name: 'Redux', note: 'Predictable global state for larger React applications.' },
      { name: 'HTML5', note: 'Semantic, accessible markup.' },
      { name: 'CSS3', note: 'Layouts with Grid and Flexbox, animations and responsive design.' },
      { name: 'Tailwind CSS', note: 'Utility-first styling and design-token based systems.' },
      { name: 'Bootstrap', note: 'Rapid responsive layouts.' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'APIs and services with clear contracts, validation and security in mind.',
    skills: [
      { name: 'Node.js', note: 'Server-side JavaScript runtime for APIs and tooling.' },
      { name: 'Express.js', note: 'Routing, middleware, validation and error handling.' },
      { name: 'REST APIs', note: 'Resource design, status codes, pagination and versioning.' },
      { name: 'Authentication', note: 'JWT sessions, password hashing and protected routes.' },
      { name: 'Firebase', note: 'Auth, Firestore and hosting for quick product iterations.' },
      { name: 'Backend architecture', note: 'Layered services, separation of concerns, clean modules.' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Data models designed around the business, not the other way around.',
    skills: [
      { name: 'MySQL', note: 'Relational schemas, joins, indexes and constraints.' },
      { name: 'PostgreSQL', note: 'Relational modelling and SQL querying.' },
      { name: 'MongoDB', note: 'Document modelling for flexible data.' },
      { name: 'Database design', note: 'Normalisation, entity relationships and integrity rules.' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    description: 'The everyday tooling that keeps delivery predictable.',
    skills: [
      { name: 'Git', note: 'Branching, pull requests and clean history.' },
      { name: 'GitHub', note: 'Code review, issues and project collaboration.' },
      { name: 'Docker', note: 'Containerised local environments.' },
      { name: 'CI/CD', note: 'Automated build and deploy pipelines.' },
      { name: 'Vercel', note: 'Frontend hosting and serverless deployments.' },
      { name: 'Figma', note: 'Reading designs, specs and handoff to code.' },
      { name: 'Responsive design', note: 'Mobile-first layouts that hold up at every breakpoint.' },
      { name: 'npm', note: 'Package management and scripts.' },
    ],
  },
]

/** Short list used in the hero marquee. */
export const coreStack = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'Express',
  'MySQL',
  'PostgreSQL',
  'MongoDB',
  'Tailwind CSS',
  'REST APIs',
  'Docker',
  'Git',
]
