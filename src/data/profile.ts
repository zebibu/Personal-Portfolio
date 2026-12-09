/**
 * ─────────────────────────────────────────────────────────────
 *  PROFILE — single source of truth for personal information.
 *  Everything here comes from the previous zebibub.com site and
 *  the CV in /public/cv. Edit this file to update the whole site.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Zebibu Alemayew Beyene',
  shortName: 'Zebibu Beyene',
  firstName: 'Zebibu',
  title: 'Full-Stack Software Developer',
  location: 'Brescia, Italy',
  siteUrl: 'https://zebibub.com',

  /** Public contact details (shown on the site). */
  email: 'zebibubeyene446@gmail.com',
  phone: '+39 379 213 5778',

  cvUrl: '/cv/zebibu-beyene-cv.pdf',
  portrait: '/images/zebibu-portrait.webp',

  socials: {
    github: 'https://github.com/zebibu',
    linkedin: 'https://www.linkedin.com/in/zebibu-alemayew-beyene-5a691228a',
  },

  /**
   * Availability badge in the hero. Only enable it when it is true —
   * it is a public statement to recruiters.
   */
  availability: {
    show: false,
    label: 'Open to full-time roles · Brescia, Milan & remote',
  },

  headline: 'Building Digital Products That Solve Real Business Problems.',
  intro:
    "I'm a software developer with 6+ years of experience building web, mobile and cloud systems: delivery and logistics platforms, ERP and CRM applications, e-commerce and e-learning.",

  about: [
    "I'm a full-stack developer based in Brescia, Italy, building web, mobile and cloud systems since 2019.",
    'My work spans a real-time delivery and logistics platform, ERP and CRM applications, e-commerce and e-learning platforms. I use React and React Native on the front end, Node.js, Express, PostgreSQL and MySQL behind them, and deploy on cloud infrastructure such as AWS.',
    'I hold a BSc in Electrical and Computer Engineering from Samara University and I am completing an MSc in Communication Technology and Multimedia at the University of Brescia, with an Erasmus+ semester in Software Engineering at the Polytechnic Institute of Bragança.',
    'I care about the space where technology meets business: understanding the workflow first, then designing secure, reliable and scalable systems that make people’s work easier. I’m especially interested in real-time mobile-cloud systems, distributed systems and cloud infrastructure.',
  ],

  languages: [
    { name: 'Amharic', level: 'Native' },
    { name: 'English', level: 'C1' },
    { name: 'Italian', level: 'B1' },
  ],
} as const

export type Profile = typeof profile
