import { Link } from 'react-router'
import { GitHubIcon, Icon, LinkedInIcon } from '@/components/ui/Icon'
import { profile } from '@/data/profile'
import { useSectionLink } from '@/lib/scroll'
import { navLinks } from './navLinks'

export function Footer() {
  const go = useSectionLink()
  const year = new Date().getFullYear()
  return (
    <footer className="relative mt-24 border-t border-line">
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" onClick={go('#top')} className="inline-flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-full bg-fg text-sm font-bold text-bg">zb</span>
              <span className="text-lg font-medium tracking-[-0.02em]">{profile.name}</span>
            </Link>
            <p className="mt-3 text-muted">{profile.title} · {profile.location}</p>
            <a href={`mailto:${profile.email}`} className="mt-6 inline-flex items-center gap-2 text-fg underline decoration-line-strong underline-offset-4 transition hover:decoration-accent">
              <Icon name="mail" size={16} /> {profile.email}
            </a>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={l.hash === '#top' ? '/' : `/${l.hash}`} onClick={go(l.hash)} className="text-muted transition hover:text-fg">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow mb-4">Elsewhere</p>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted transition hover:text-fg"><GitHubIcon size={15} /> GitHub</a></li>
              <li><a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted transition hover:text-fg"><LinkedInIcon size={15} /> LinkedIn</a></li>
              <li><a href={profile.cvUrl} download className="inline-flex items-center gap-2 text-muted transition hover:text-fg"><Icon name="download" size={15} /> Curriculum vitae</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-subtle" suppressHydrationWarning>© {year} {profile.name}. All rights reserved.</p>
          <a
            href="/"
            onClick={go('#top')}
            className="group inline-flex items-center gap-3 text-sm text-muted transition hover:text-fg"
          >
            Back to top
            <span className="grid size-10 place-items-center rounded-full border border-line-strong transition-transform duration-500 group-hover:-translate-y-1 group-hover:border-white/30">
              <Icon name="arrowUp" size={16} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
