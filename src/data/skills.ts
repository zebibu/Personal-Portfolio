/**
 * SKILLS — based on the CV in /public/cv. Only list technologies you genuinely use.
 * `note` is a short, honest line about how you use it (shown on hover/focus).
 * `logo` is a file in /public/icons/tech (official logos from Devicon, MIT);
 * `glyph` is a built-in line icon for skills that are not a single technology.
 */

import type { IconName } from '@/components/ui/Icon'

export type Skill = { name: string; note: string; logo?: string; glyph?: IconName }
export type SkillGroup = {
  id: string
  title: string
  description: string
  skills: Skill[]
  wide?: boolean
}

const logo = (file: string) => `/icons/tech/${file}.svg`

export const skillGroups: SkillGroup[] = [
  {
    id: 'solutions',
    title: 'What I build',
    description: 'The kinds of products I design and deliver, end to end.',
    wide: true,
    skills: [
      { name: 'ERP systems', glyph: 'layers', note: 'Customers, suppliers, employees, sales, purchasing, inventory, orders and reporting (BusinessTech Solutions, RestaurantOS).' },
      { name: 'CRM systems', glyph: 'users', note: 'Customer records, segments, loyalty and history, with dashboards and role management.' },
      { name: 'POS systems', glyph: 'cart', note: 'Point of sale with orders, modifiers, discounts, split bills and payments (RestaurantOS).' },
      { name: 'SaaS software', glyph: 'chart', note: 'Multi-role web products with dashboards, permissions and subscriptions in mind.' },
      { name: 'Mobile applications', glyph: 'smartphone', note: 'React Native and Expo apps for customers and couriers (GUZO, Shemeta).' },
      { name: 'APIs & integrations', glyph: 'code', note: 'REST APIs connecting web, mobile and backend systems, plus payment and third-party integrations.' },
      { name: 'Cloud (AWS)', logo: logo('amazonwebservices'), note: 'EC2 hosting, S3 storage, IAM users, roles and permissions; monitoring and security setup.' },
      { name: 'AI & automation', glyph: 'sparkle', note: 'AI assistants on Gemini and Hugging Face models (Evangadi Forum, Shemeta), scheduled jobs and automated notifications.' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Component-driven interfaces that are fast, accessible and responsive.',
    skills: [
      { name: 'React', logo: logo('react'), note: 'Component architecture, hooks, context and state management.' },
      { name: 'JavaScript', logo: logo('javascript'), note: 'Modern ES features, async patterns and the DOM.' },
      { name: 'TypeScript', logo: logo('typescript'), note: 'Typed components, API contracts and safer refactoring (RestaurantOS).' },
      { name: 'HTML5', logo: logo('html5'), note: 'Semantic, accessible markup.' },
      { name: 'CSS3', logo: logo('css3'), note: 'Grid, Flexbox, animations and responsive design.' },
      { name: 'Tailwind CSS', logo: logo('tailwindcss'), note: 'Utility-first styling and design tokens (Shemeta, RestaurantOS).' },
      { name: 'Bootstrap', logo: logo('bootstrap'), note: 'Rapid responsive layouts.' },
      { name: 'Vite', logo: logo('vitejs'), note: 'Fast builds and dev servers for React apps.' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    description: 'Cross-platform apps that share logic and APIs with the web.',
    skills: [
      { name: 'React Native', logo: logo('reactnative'), note: 'Customer and courier apps with maps, real-time tracking and notifications.' },
      { name: 'Expo', logo: logo('expo'), note: 'Builds, over-the-air updates and store submission with EAS.' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    description: 'Services with clear contracts, validation and security in mind.',
    skills: [
      { name: 'Node.js', logo: logo('nodejs'), note: 'Server-side JavaScript for APIs, real-time services and jobs.' },
      { name: 'Express.js', logo: logo('express'), note: 'Routing, middleware, validation and error handling.' },
      { name: 'PHP', logo: logo('php'), note: 'Server-side web applications.' },
      { name: 'REST APIs', glyph: 'code', note: 'Resource design, status codes, pagination and versioning.' },
      { name: 'Authentication', glyph: 'user', note: 'JWT sessions, password hashing, roles and protected routes.' },
    ],
  },
  {
    id: 'database',
    title: 'Databases',
    description: 'Data models designed around the business, not the other way around.',
    skills: [
      { name: 'PostgreSQL', logo: logo('postgresql'), note: 'Relational modelling, constraints and SQL querying.' },
      { name: 'MySQL', logo: logo('mysql'), note: 'Relational schemas, joins, indexes and constraints.' },
      { name: 'MongoDB', logo: logo('mongodb'), note: 'Document modelling for flexible data.' },
      { name: 'Supabase', logo: logo('supabase'), note: 'Postgres, storage and auth for production apps (GUZO, Shemeta).' },
      { name: 'Firebase', logo: logo('firebase'), note: 'Auth and hosting for quick product iterations.' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & deployment',
    description: 'Infrastructure that is secure, monitored and sized for the job.',
    skills: [
      { name: 'AWS', logo: logo('amazonwebservices'), note: 'EC2, S3 and IAM: hosting, storage, users, roles and permissions.' },
      { name: 'Vercel', logo: logo('vercel'), note: 'Frontend hosting and deployments for every live project.' },
      { name: 'Deployment & monitoring', glyph: 'cloud', note: 'Server environments, monitoring and resource optimisation.' },
      { name: 'Security configuration', glyph: 'shield', note: 'Least-privilege access, secrets handling and hardened servers.' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & design',
    description: 'The everyday tooling that keeps delivery predictable.',
    skills: [
      { name: 'Git', logo: logo('git'), note: 'Branching, pull requests and clean history.' },
      { name: 'GitHub', logo: logo('github'), note: 'Code review, issues and project collaboration.' },
      { name: 'Figma', logo: logo('figma'), note: 'Interface design, specs and handoff to code.' },
      { name: 'Photoshop', logo: logo('photoshop'), note: 'Image editing and visual assets.' },
    ],
  },
]

/** Short list used in the hero marquee. */
export const coreStack: { name: string; logo: string }[] = [
  { name: 'React', logo: logo('react') },
  { name: 'React Native', logo: logo('reactnative') },
  { name: 'TypeScript', logo: logo('typescript') },
  { name: 'Node.js', logo: logo('nodejs') },
  { name: 'Express', logo: logo('express') },
  { name: 'PostgreSQL', logo: logo('postgresql') },
  { name: 'MySQL', logo: logo('mysql') },
  { name: 'MongoDB', logo: logo('mongodb') },
  { name: 'Supabase', logo: logo('supabase') },
  { name: 'AWS', logo: logo('amazonwebservices') },
  { name: 'Tailwind CSS', logo: logo('tailwindcss') },
  { name: 'Git', logo: logo('git') },
]
