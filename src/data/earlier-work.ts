/**
 * EARLIER BUILDS — real projects carried over from the previous site.
 * Add `github` links when the repositories are public.
 */

export type EarlierWork = {
  name: string
  description: string
  image: string
  stack: string[]
  live?: string
  github?: string
}

export const earlierWork: EarlierWork[] = [
  {
    name: 'Amazon Clone',
    description:
      'E-commerce storefront with product categories, cart, and account creation with authentication.',
    image: '/images/work/amazon-clone.webp',
    stack: ['React', 'Node.js', 'Firebase'],
    live: 'https://gorgeous-concha-ae7cb0.netlify.app/',
    github: 'https://github.com/zebibu/AMAZON-CLONE',
  },
  {
    name: 'Netflix Clone',
    description:
      'Streaming interface with dynamic movie rows and responsive layouts powered by the TMDB API.',
    image: '/images/work/netflix-clone.webp',
    stack: ['React', 'TMDB API', 'Firebase'],
    github: 'https://github.com/zebibu/NETFLIX---CLONE',
  },
]
