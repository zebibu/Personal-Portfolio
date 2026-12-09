/**
 * EXPERIENCE & EDUCATION — taken from the CV in /public/cv (Dec 2026).
 *
 * To add an entry, copy an object and edit it. Entries render in the
 * order listed. Leave `period` empty ('') if you don't want dates shown.
 *
 * Example — new job:
 * {
 *   kind: 'work',
 *   role: 'Frontend Developer',
 *   org: 'Company name',
 *   place: 'Milan, Italy',
 *   period: '2026 — Present',
 *   points: ['What you built', 'Impact you can verify'],
 *   tags: ['React', 'TypeScript'],
 * },
 */

export type TimelineEntry = {
  kind: 'work' | 'education' | 'training' | 'exchange'
  role: string
  org: string
  place: string
  period: string
  points: string[]
  tags?: string[]
}

export const timeline: TimelineEntry[] = [
  {
    kind: 'work',
    role: 'Cloud & Backend Developer (AWS)',
    org: 'Independent project',
    place: 'Brescia, Italy (remote)',
    period: 'Sep 2025 — Dec 2025',
    points: [
      'Designed and configured AWS infrastructure for web and backend applications: EC2 hosting, S3 storage, IAM users, roles and permissions.',
      'Set up server environments, monitoring, security measures and resource optimisation; integrated cloud services with REST APIs and web/mobile apps.',
    ],
    tags: ['AWS EC2', 'S3', 'IAM', 'REST APIs'],
  },
  {
    kind: 'work',
    role: 'Full-Stack & Mobile Developer',
    org: 'GUZO (independent project)',
    place: 'Remote',
    period: 'Sep 2024 — Aug 2025',
    points: [
      'Built GUZO, a food-delivery and logistics platform: mobile apps for customers and couriers, web platforms for merchants and administrators.',
      'Implemented order management, delivery assignment, real-time tracking, rider management, notifications and operations monitoring.',
    ],
    tags: ['React', 'React Native', 'Node.js', 'Express', 'PostgreSQL', 'Supabase'],
  },
  {
    kind: 'work',
    role: 'Software Developer',
    org: 'BusinessTech Solutions',
    place: 'Ethiopia (remote)',
    period: 'Oct 2024 — Jun 2025',
    points: [
      'Designed and developed ERP and CRM applications covering customers, suppliers, employees, sales, purchasing, inventory, orders and reporting.',
      'Built dashboards, user and role management, database designs and REST API integrations, with a focus on security, reliability and scalability.',
    ],
    tags: ['ERP', 'CRM', 'Dashboards', 'REST APIs'],
  },
  {
    kind: 'work',
    role: 'Backend Developer',
    org: 'ALADIA',
    place: 'Italy (remote)',
    period: 'Jun 2024 — Nov 2024',
    points: [
      'Developed and maintained server-side services and REST APIs connecting web, mobile and backend systems.',
      'Implemented authentication and authorisation, database logic and external integrations; worked on performance optimisation, debugging and testing within a development team.',
    ],
    tags: ['Node.js', 'REST APIs', 'Authentication'],
  },
  {
    kind: 'exchange',
    role: 'Erasmus+ Exchange — Software Engineering',
    org: 'Polytechnic Institute of Bragança',
    place: 'Bragança, Portugal',
    period: 'Sep 2023 — Feb 2024',
    points: ['One-semester Erasmus+ mobility in the Software Engineering programme: software design and development methods.'],
  },
  {
    kind: 'education',
    role: 'M.Sc. Communication Technology and Multimedia',
    org: 'University of Brescia',
    place: 'Brescia, Italy',
    period: 'Oct 2022 — Present',
    points: [
      'About 90 of 120 ECTS completed; expected completion December 2027.',
      'Focus on networked and multimedia communication systems.',
    ],
  },
  {
    kind: 'work',
    role: 'Full-Stack Developer',
    org: 'Shemeta e-commerce (independent project)',
    place: 'Addis Ababa, Ethiopia',
    period: 'Aug 2021 — Jun 2022',
    points: [
      'Built an e-commerce platform with product catalogue, categories, customers, orders, admin tools and order monitoring, with attention to UX, performance and transaction security.',
    ],
    tags: ['E-commerce', 'Full-stack'],
  },
  {
    kind: 'work',
    role: 'Web Developer — Educational Platforms',
    org: 'Freelance',
    place: 'Addis Ababa, Ethiopia',
    period: 'Mar 2019 — Oct 2021',
    points: [
      'Built e-learning systems for managing students, teachers, courses, enrolments and learning materials, with admin dashboards, authentication, role management and progress tracking.',
    ],
    tags: ['E-learning', 'Dashboards', 'Authentication'],
  },
  {
    kind: 'education',
    role: 'B.Sc. Electrical and Computer Engineering',
    org: 'Samara University',
    place: 'Semera, Ethiopia',
    period: 'Sep 2017 — Jun 2021',
    points: ['Degree taught in English. Foundations in programming, computer architecture, computer networks and signals.'],
  },
]

export type Achievement = { title: string; detail: string; year: string }

export const achievements: Achievement[] = [
  { title: 'Regional Scholarship', detail: 'Regional scholarship for university studies', year: '2022' },
  { title: 'Italian Language Certificate', detail: 'CPIA 1 Brescia — Europass level A2', year: '2023' },
]
