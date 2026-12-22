import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { GitHubIcon, Icon } from '@/components/ui/Icon'
import { ProjectVisual } from '@/components/ui/ProductPreview'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tag } from '@/components/ui/Tag'
import { earlierWork } from '@/data/earlier-work'
import { projects, type Project } from '@/data/projects'
import { cn } from '@/lib/cn'
import { useMediaQuery } from '@/lib/useMediaQuery'

const groups = {
  All: () => true,
  'Business systems': (p: Project) => ['restaurant-os', 'kiray', 'nexus-erp', 'clientflow', 'factory-os', 'workspace', 'logitrack', 'gymdesk', 'garageline', 'edunest', 'herdbook', 'agrilink', 'plantcore', 'homefix', 'martcircle', 'medlink'].includes(p.slug),
  'Commerce & web': (p: Project) => ['shemeta', 'guzo', 'evangadi-forum', 'marketly', 'buildora', 'garageline', 'shoppilot', 'agrilink', 'homefix', 'martcircle'].includes(p.slug),
  Mobile: (p: Project) => p.platform === 'mobile',
} as const
type Group = keyof typeof groups

function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const desktop = useMediaQuery('(min-width: 1024px)')
  const y = useTransform(scrollYProgress, [0, 1], desktop ? [50, -50] : [0, 0])
  const href = `/projects/${project.slug}`
  const live = project.kind === 'live'
  const tpl = project.kind === 'template'

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      aria-labelledby={`p-${project.slug}`}
      className="grid items-center gap-8 border-t border-line py-14 first:border-t-0 lg:grid-cols-12 lg:gap-12 lg:py-20"
    >
      <div className={cn('lg:col-span-5', flip && 'lg:order-2 lg:col-start-8')}>
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm text-accent">{project.index}</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
            <span className="eyebrow">{project.category}</span>
            {live ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/[0.08] px-2 py-0.5 text-[11px] font-medium text-success-ink">
                <span className="size-1.5 rounded-full bg-success" aria-hidden="true" /> Live
              </span>
            ) : (
              <span className="rounded-full border border-line-strong px-2 py-0.5 text-[11px] text-muted">{tpl ? 'Concept · template' : 'Concept'}</span>
            )}
          </div>
          <h3 id={`p-${project.slug}`} className="mt-5 text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.045em]">
            {project.name}
          </h3>
          <p className="mt-3 text-lg text-fg/90">{project.tagline}</p>
          <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={live || tpl ? 'Technology stack' : 'Proposed technology stack'}>
            {project.stack.slice(0, 6).map((s) => (
              <li key={s}><Tag>{s}</Tag></li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to={href} className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition hover:bg-fg/85">
              View case study
              <Icon name="arrowRight" size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            {!live && !tpl && (
              <Link to={`${href}#demo`} className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-fg">
                <Icon name="play" size={14} /> Interactive demo
              </Link>
            )}
            {project.links.live && (
              <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-fg">
                <Icon name="external" size={14} /> {project.liveLabel ?? (live ? 'Visit live site' : 'Live')}
              </a>
            )}
            {project.moreLinks?.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-fg">
                <Icon name="external" size={14} /> {l.label}
              </a>
            ))}
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-fg">
                <GitHubIcon size={14} /> Code
              </a>
            )}
          </div>
        </Reveal>
      </div>

      <div className={cn('relative lg:col-span-7', flip && 'lg:order-1 lg:col-start-1')}>
        <motion.div style={{ y }} className="group relative">
          <div
            aria-hidden="true"
            className="absolute -inset-8 -z-10 rounded-[40px] opacity-40 blur-3xl transition-opacity duration-700 group-hover:opacity-70"
            style={{ background: `radial-gradient(closest-side, ${project.hue}40, transparent)` }}
          />
          <div className="transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.01]">
            <ProjectVisual project={project} />
          </div>
          <Link to={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0 z-10 rounded-xl" />
          <span className="pointer-events-none absolute right-4 top-12 z-20 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-fg px-3 py-1.5 text-xs font-medium text-bg opacity-0 shadow-xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            Open case study <Icon name="arrowUpRight" size={13} />
          </span>
        </motion.div>
      </div>
    </motion.article>
  )
}

export function Projects() {
  const [group, setGroup] = useState<Group>('All')
  const list = projects.filter(groups[group])

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(59,91,242,0.08),transparent)]" />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 xl:flex-row xl:items-end">
          <SectionHeading
            id="projects-title"
            index="02"
            eyebrow="Selected projects"
            title="Products companies actually need."
            description="Six live projects (RestaurantOS, the GUZO website, the GUZO customer and rider apps, the Shemeta marketplace, Evangadi Forum and the Kiray rental platform design preview), followed by eighteen product concepts across ERP, industrial ERP, CRM, manufacturing, commerce, logistics, healthcare, education, agriculture, livestock, gyms, garages, retail and mobile. Every project has a full case study. Then two website concepts (Adeyo real estate and Arada fashion) that I rebranded from licensed HorizonX templates. Concepts are labelled as such: the product concepts each have a working interactive demo built on realistic demo data, sixteen of them also have their own animated concept website (in English, Italian and Amharic, with a light and dark mode), and none is a client engagement."
          />
          <Reveal delay={0.1}>
            <div role="tablist" aria-label="Filter projects" className="scrollbar-none -mx-1 flex max-w-full gap-1.5 overflow-x-auto rounded-full border border-line bg-fg/[0.02] p-1">
              {(Object.keys(groups) as Group[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  role="tab"
                  aria-selected={group === g}
                  onClick={() => setGroup(g)}
                  className={cn('relative whitespace-nowrap rounded-full px-4 py-2 text-[13px] transition-colors', group === g ? 'text-bg' : 'text-muted hover:text-fg')}
                >
                  {group === g && <motion.span layoutId="proj-filter" className="absolute inset-0 rounded-full bg-fg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="relative">{g}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-10">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <ProjectRow key={p.slug} project={p} flip={i % 2 === 1} />
            ))}
          </AnimatePresence>
        </div>

        {/* Earlier builds (real projects from the previous site) */}
        <div className="mt-20 border-t border-line pt-16">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Earlier builds</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">Where it started</h3>
              </div>
              <p className="max-w-md text-sm text-muted">Projects I built while learning the craft: authentication, APIs, databases and responsive interfaces.</p>
            </div>
          </Reveal>
          <div className={cn('mt-10 grid gap-5', earlierWork.length % 3 === 0 ? 'md:grid-cols-3' : 'md:grid-cols-2')}>
            {earlierWork.map((w, i) => (
              <Reveal key={w.name} delay={i * 0.06} className="h-full">
                <article className="group card flex h-full flex-col overflow-hidden">
                  <div className="overflow-hidden border-b border-line">
                    <img src={w.image} alt={`${w.name} shown on laptop, tablet and phone`} width={940} height={788} loading="lazy" decoding="async" className={cn('w-full object-cover transition duration-700 group-hover:scale-[1.04]', earlierWork.length % 3 === 0 ? 'aspect-[940/788]' : 'aspect-[16/9] object-[center_72%]')} />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h4 className="text-lg font-medium tracking-[-0.02em]">{w.name}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{w.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">{w.stack.map((s) => <li key={s}><Tag>{s}</Tag></li>)}</ul>
                    {(w.live || w.github) && (
                      <div className="mt-auto flex gap-5 pt-5 text-sm">
                        {w.live && <a href={w.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent">Live demo <Icon name="arrowUpRight" size={14} /></a>}
                        {w.github && <a href={w.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-fg"><GitHubIcon size={14} /> Code</a>}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
