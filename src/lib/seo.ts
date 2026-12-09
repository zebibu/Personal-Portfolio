import { profile } from '@/data/profile'
import { getProject, projects } from '@/data/projects'

export type PageMeta = {
  title: string
  description: string
  path: string
  image?: string
}

const DEFAULT_DESCRIPTION =
  'Zebibu Beyene — full-stack software developer in Brescia, Italy, building modern web applications, scalable business systems and intuitive digital experiences with React, TypeScript and Node.js.'

export function getMeta(pathname: string): PageMeta {
  const clean = pathname.replace(/\/+$/, '') || '/'
  const match = clean.match(/^\/projects\/([^/]+)$/)
  if (match) {
    const project = getProject(match[1])
    if (project) {
      return {
        title: `${project.name} — ${project.category} case study | ${profile.shortName}`,
        description: `${project.summary} ${project.kind === 'live' ? 'A live project' : 'A portfolio concept'} by ${profile.shortName}.`,
        path: clean,
      }
    }
  }
  if (clean === '/') {
    return {
      title: `${profile.shortName} — ${profile.title}`,
      description: DEFAULT_DESCRIPTION,
      path: '/',
    }
  }
  return {
    title: `Page not found | ${profile.shortName}`,
    description: DEFAULT_DESCRIPTION,
    path: clean,
  }
}

export const prerenderRoutes = ['/', ...projects.map((p) => `/projects/${p.slug}`)]
