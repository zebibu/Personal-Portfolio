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
  email: 'z.beyene@studenti.unibs.it',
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
    "I'm a software developer focused on building modern web applications, scalable business systems, and intuitive digital experiences.",

  about: [
    "I'm a full-stack developer based in Brescia, Italy. I build responsive, user-friendly applications with React, Node.js and relational databases — from the data model and API to the last pixel of the interface.",
    'My background is in engineering: a Bachelor’s in Electrical and Computer Engineering from Samara University and a Master’s in Communication Technologies and Multimedia from the University of Brescia. Before moving fully into software, I worked in machine control at a beverage production plant — which taught me how real operations run, and why the software behind them has to be reliable, clear and fast.',
    'I care about the space where technology meets business: understanding the workflow first, then designing systems that make people’s work measurably easier.',
  ],

  languages: [
    { name: 'Amharic', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'Italian', level: 'A2 (certified)' },
  ],
} as const

export type Profile = typeof profile
