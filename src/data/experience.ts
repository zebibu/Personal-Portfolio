/**
 * EXPERIENCE & EDUCATION — taken from the CV in /public/cv.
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
    kind: 'education',
    role: 'M.Sc. Communication Technologies and Multimedia',
    org: 'University of Brescia — Department of Information Engineering',
    place: 'Brescia, Italy',
    period: '2022 — 2025',
    points: [
      'Second-level degree in Telecommunications Engineering (LM-27).',
      'Coursework across networks, multimedia systems and information engineering.',
    ],
  },
  {
    kind: 'exchange',
    role: 'Erasmus+ Exchange — Informatics',
    org: 'Polytechnic Institute of Bragança',
    place: 'Bragança, Portugal',
    period: '2023 · 4 months',
    points: ['European Union exchange programme in informatics, taught in English.'],
  },
  {
    kind: 'work',
    role: 'Machine Control — Intern / Trainee',
    org: 'Heineken',
    place: 'Harar, Ethiopia',
    period: 'Aug 2021 — Jul 2022',
    points: [
      'Monitored, troubleshot and optimised machinery on a beverage production line.',
      'Handled routine maintenance and calibration to keep equipment performing to spec.',
      'Worked with engineering teams to identify process improvements and support quality control.',
      'Contributed to training material and documentation for knowledge transfer.',
    ],
    tags: ['Manufacturing', 'Process optimisation', 'Quality control'],
  },
  {
    kind: 'training',
    role: 'Web Development Bootcamp',
    org: 'Udemy',
    place: 'Online',
    period: '2021 — 2022 · 8 months',
    points: [
      'Intensive full-stack web development programme — web programming assessed at advanced level.',
      'Hands-on projects across frontend, backend and databases.',
    ],
    tags: ['React', 'Node.js', 'MySQL'],
  },
  {
    kind: 'education',
    role: 'B.Sc. Electrical and Computer Engineering',
    org: 'Samara University',
    place: 'Ethiopia',
    period: '',
    points: ['Foundations in programming, digital systems, electronics and computer engineering.'],
  },
]

export type Achievement = { title: string; detail: string; year: string }

export const achievements: Achievement[] = [
  { title: 'Regional Scholarship', detail: 'Regional scholarship for university studies', year: '2022' },
  { title: 'Italian Language Certificate', detail: 'CPIA 1 Brescia — Europass level A2', year: '2023' },
]
