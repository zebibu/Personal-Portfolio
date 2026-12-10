import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { previews } from '@/components/previews'
import { GitHubIcon, Icon } from '@/components/ui/Icon'
import { ProductPreview, ProjectVisual, ShotView } from '@/components/ui/ProductPreview'
import { Reveal, RevealItem, Stagger } from '@/components/ui/Reveal'
import { SplitText } from '@/components/ui/SplitText'
import { Tag } from '@/components/ui/Tag'
import { projects } from '@/data/projects'
import { cn } from '@/lib/cn'
import { useSmoothScroll } from '@/lib/scroll'
import { NotFound } from './NotFound'

const toc = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Business problem' },
  { id: 'solution', label: 'Solution' },
  { id: 'features', label: 'Main features' },
  { id: 'demo', label: 'Demo' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'design', label: 'UI/UX decisions' },
  { id: 'screens', label: 'Screens' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'outcomes', label: 'Outcomes' },
]

function Block({ id, num, title, children, className }: { id: string; num: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={cn('scroll-mt-28 border-t border-line py-14 sm:py-16', className)}>
      <Reveal>
        <h2 id={`${id}-h`} className="eyebrow"><span className="text-accent">{num}</span> · {title}</h2>
      </Reveal>
      <div className="mt-6">{children}</div>
    </section>
  )
}

function useActiveToc() {
  const [active, setActive] = useState('overview')
  useEffect(() => {
    const els = toc.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

export function CaseStudy() {
  const { slug = '' } = useParams()
  const idx = projects.findIndex((p) => p.slug === slug)
  const project = projects[idx]
  const entry = previews[slug]
  const live = project?.kind === 'live'
  const tpl = project?.kind === 'template'
  const shotsOnly = live || tpl
  const views = entry?.views ?? project?.shots?.map((s) => ({ id: s.id, label: s.label })) ?? []
  const cover = entry?.cover ?? views[0]?.id ?? ''
  const [demoView, setDemoView] = useState(cover)
  const { scrollTo } = useSmoothScroll()
  const active = useActiveToc()

  useEffect(() => {
    setDemoView(cover)
  }, [slug, cover])

  if (!project || (!entry && !project.shots?.length)) return <NotFound />

  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]
  const otherViews = views.filter((v) => v.id !== cover)
  const shotFor = (id: string) => project.shots?.find((s) => s.id === id)

  return (
    <article className="relative">
      {/* Hero */}
      <header className="relative overflow-hidden pb-12 pt-32 sm:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_30%,transparent_75%)]" />
          <div className="absolute -top-40 left-1/2 h-[600px] w-[1000px] -translate-x-1/2 rounded-full" style={{ background: `radial-gradient(closest-side, ${project.hue}30, transparent)` }} />
        </div>
        <div className="container-x relative">
          <Link to="/#projects" className="enter inline-flex items-center gap-2 text-sm text-muted transition hover:text-fg">
            <Icon name="arrowLeft" size={15} /> All projects
          </Link>
          <div className="enter mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: '0.05s' }}>
            <span className="font-mono text-sm text-accent">{project.index}</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
            <span className="eyebrow">{project.category}</span>
            {live ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/[0.08] px-2.5 py-0.5 text-xs text-success-ink">
                <span className="size-1.5 rounded-full bg-success" aria-hidden="true" /> Live project
              </span>
            ) : (
              <span className="rounded-full border border-warning/30 bg-warning/[0.08] px-2.5 py-0.5 text-xs text-warning">{tpl ? 'Portfolio concept · built on a template' : 'Portfolio concept'}</span>
            )}
          </div>
          <SplitText as="h1" text={project.name} delay={0.1} className="mt-5 text-[clamp(3rem,9vw,7rem)] font-semibold leading-[0.95] tracking-[-0.055em]" />
          <p className="enter mt-6 max-w-2xl text-xl leading-relaxed text-muted sm:text-2xl" style={{ animationDelay: '0.3s' }}>
            {project.tagline}
          </p>

          <dl className="enter mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4" style={{ animationDelay: '0.4s' }}>
            <div>
              <dt className="eyebrow">Type</dt>
              <dd className="mt-2 text-sm">{project.platform === 'mobile' ? 'Mobile application' : 'Web application'}</dd>
            </div>
            <div>
              <dt className="eyebrow">Role</dt>
              <dd className="mt-2 text-sm">{project.role ?? 'Product design & full-stack development'}</dd>
            </div>
            <div>
              <dt className="eyebrow">Status</dt>
              <dd className="mt-2 text-sm">{project.status ?? 'Concept with interactive prototype'}</dd>
            </div>
            <div>
              <dt className="eyebrow">Links</dt>
              <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {!shotsOnly && (
                  <a href="#demo" onClick={(e) => { e.preventDefault(); scrollTo('#demo') }} className="inline-flex items-center gap-1.5 underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                    <Icon name="play" size={13} /> Demo
                  </a>
                )}
                {project.links.live && <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline underline-offset-4">{project.liveLabel ?? 'Live'} <Icon name="arrowUpRight" size={13} /></a>}
                {project.moreLinks?.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline underline-offset-4">{l.label} <Icon name="arrowUpRight" size={13} /></a>)}
                {project.links.github && <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline underline-offset-4"><GitHubIcon size={13} /> Code</a>}
              </dd>
            </div>
          </dl>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-14"
          >
            <div aria-hidden="true" className="absolute -inset-10 -z-10 rounded-[48px] opacity-60 blur-3xl" style={{ background: `radial-gradient(closest-side, ${project.hue}35, transparent)` }} />
            <ProjectVisual project={project} lazy={false} />
          </motion.div>
        </div>
      </header>

      <div className="container-x grid gap-10 lg:grid-cols-[200px_1fr] lg:gap-16">
        {/* Table of contents */}
        <nav aria-label="Case study sections" className="hidden lg:block">
          <ul className="sticky top-28 flex flex-col gap-1 border-l border-line py-14">
            {toc.map((t) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  onClick={(e) => { e.preventDefault(); scrollTo(`#${t.id}`) }}
                  className={cn('-ml-px block border-l py-1.5 pl-4 text-sm transition-colors', active === t.id ? 'border-accent text-fg' : 'border-transparent text-subtle hover:text-muted')}
                >
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <Block id="overview" num="01" title="Project overview" className="border-t-0">
            <Reveal><p className="max-w-3xl text-xl leading-relaxed text-fg/90 sm:text-2xl">{project.overview}</p></Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-3xl rounded-xl border border-line bg-fg/[0.02] p-4 text-sm text-muted">
                <Icon name="alert" size={14} className="mr-1.5 inline -translate-y-px text-warning" />
                {project.note ?? 'This is a portfolio concept that shows how I approach a real business problem. It was not built for a client. All data in the demo is fictional.'}
              </p>
            </Reveal>
          </Block>

          <Block id="problem" num="02" title="Business problem">
            <div className="grid gap-8 md:grid-cols-2">
              <Reveal><p className="text-lg leading-relaxed text-muted">{project.problem}</p></Reveal>
              <Stagger className="space-y-3">
                {project.problemPoints.map((p) => (
                  <RevealItem key={p}>
                    <div className="flex gap-3 rounded-xl border border-line bg-fg/[0.02] p-4 text-[15px]">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-danger/15 text-danger"><Icon name="x" size={11} strokeWidth={2.5} /></span>
                      {p}
                    </div>
                  </RevealItem>
                ))}
              </Stagger>
            </div>
          </Block>

          <Block id="solution" num="03" title="Proposed solution">
            <Reveal>
              <p className="max-w-3xl text-2xl font-medium leading-snug tracking-[-0.02em] text-gradient sm:text-3xl">{project.solution}</p>
            </Reveal>
          </Block>

          <Block id="features" num="04" title="Main features">
            <Stagger className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 xl:grid-cols-3" stagger={0.04}>
              {project.features.map((f, i) => (
                <RevealItem key={f.title} className="bg-bg">
                  <div className="h-full bg-fg/[0.015] p-6 transition-colors hover:bg-fg/[0.035]">
                    <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-3 font-medium tracking-[-0.01em]">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.body}</p>
                  </div>
                </RevealItem>
              ))}
            </Stagger>
          </Block>

          <Block id="demo" num="05" title={live ? 'See it live' : tpl ? 'Screens' : 'Interactive demo'}>
            <Reveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{live ? (project.platform === 'mobile' ? 'Screens from the apps' : 'Screens from the live site') : tpl ? 'Screens from the build' : 'Try it yourself'}</h3>
                  <p className="mt-2 max-w-xl text-muted">
                    {shotsOnly
                      ? project.shotsIntro ?? 'Screenshots taken from the deployed site. Switch between them with the tabs, or open the live site to explore it yourself.'
                      : 'A working prototype with realistic demo data. Use the tabs or the in-app navigation, and click around: the filters, buttons and forms all work.'}
                  </p>
                  {shotsOnly && project.links.live && (
                    <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition hover:bg-fg/85">
                      {project.liveLabel ?? 'Open the live site'} <Icon name="arrowUpRight" size={14} />
                    </a>
                  )}
                </div>
                <div role="tablist" aria-label={`${project.name} screens`} className="scrollbar-none flex max-w-full shrink-0 gap-1 overflow-x-auto rounded-full border border-line bg-fg/[0.02] p-1">
                  {views.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      role="tab"
                      aria-selected={demoView === v.id}
                      aria-controls="demo-panel"
                      onClick={() => setDemoView(v.id)}
                      className={cn('relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] transition-colors', demoView === v.id ? 'text-bg' : 'text-muted hover:text-fg')}
                    >
                      {demoView === v.id && <motion.span layoutId="demo-tab" className="absolute inset-0 rounded-full bg-fg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                      <span className="relative">{v.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div id="demo-panel" role="tabpanel" aria-label={shotsOnly ? `${project.name} screenshots` : `${project.name} interactive prototype`} className="mt-8">
                {entry ? (
                  <ProductPreview slug={project.slug} view={demoView} onViewChange={setDemoView} interactive />
                ) : (
                  shotFor(demoView) && <ShotView shot={shotFor(demoView)!} name={project.name} eager />
                )}
                {project.platform === 'web' && !shotsOnly && <p className="mt-3 flex items-center gap-2 text-xs text-subtle md:hidden">
                  <Icon name="layout" size={13} /> Designed for desktop. It still works here, but it's best viewed on a larger screen.
                </p>}
              </div>
            </Reveal>
          </Block>

          <Block id="architecture" num="06" title="Technical architecture">
            <Stagger className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {project.architecture.layers.map((l, i) => (
                <RevealItem key={l.name}>
                  <div className="card relative h-full p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium">{l.name}</h3>
                      <span className="font-mono text-xs text-subtle">L{i + 1}</span>
                    </div>
                    <ul className="mt-4 space-y-2 text-sm text-muted">
                      {l.items.map((it) => (
                        <li key={it} className="flex gap-2"><span className="mt-[7px] size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />{it}</li>
                      ))}
                    </ul>
                    {i < project.architecture.layers.length - 1 && (
                      <span aria-hidden="true" className="absolute -right-2.5 top-1/2 z-10 hidden size-5 -translate-y-1/2 place-items-center rounded-full border border-line-strong bg-bg text-subtle xl:grid">
                        <Icon name="arrowRight" size={11} />
                      </span>
                    )}
                  </div>
                </RevealItem>
              ))}
            </Stagger>
            <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1fr]">
              <Reveal>
                <h3 className="font-medium">Implementation notes</h3>
                <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-muted">
                  {project.architecture.notes.map((n) => (
                    <li key={n} className="flex gap-3"><Icon name="check" size={16} className="mt-1 shrink-0 text-success" />{n}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.06}>
                <h3 id="stack" className="font-medium">{shotsOnly ? 'Technology stack' : 'Proposed technology stack'}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((s) => <li key={s}><Tag className="px-3 py-1.5 text-xs">{s}</Tag></li>)}
                </ul>
                {!shotsOnly && <p className="mt-4 text-xs text-subtle">The demo on this page is built with React, TypeScript and Tailwind CSS.</p>}
              </Reveal>
            </div>
          </Block>

          <Block id="design" num="07" title="UI/UX design decisions">
            <Stagger className="grid gap-4 md:grid-cols-3">
              {project.decisions.map((d) => (
                <RevealItem key={d.title}>
                  <div className="h-full border-l-2 py-1 pl-5" style={{ borderColor: project.hue }}>
                    <h3 className="font-medium">{d.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{d.body}</p>
                  </div>
                </RevealItem>
              ))}
            </Stagger>
          </Block>

          <Block id="screens" num="08" title="Screens">
            <div className="grid gap-6 md:grid-cols-2">
              {otherViews.map((v, i) => (
                <Reveal key={v.id} delay={i * 0.06}>
                  <figure>
                    <ProjectVisual project={project} view={v.id} />
                    <figcaption className="mt-3 flex items-center justify-between text-sm text-muted">
                      {v.label}
                      <button type="button" onClick={() => { setDemoView(v.id); scrollTo('#demo') }} className="inline-flex items-center gap-1 text-subtle transition hover:text-fg">
                        {shotsOnly ? 'Show above' : 'Open in demo'} <Icon name="arrowUp" size={13} />
                      </button>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </Block>

          <Block id="challenges" num="09" title="Challenges & implementation details">
            <div className="divide-y divide-line rounded-2xl border border-line">
              {project.challenges.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.05}>
                  <div className="grid gap-2 p-6 md:grid-cols-[1fr_1.6fr] md:gap-8">
                    <h3 className="font-medium">{c.title}</h3>
                    <p className="text-[15px] leading-relaxed text-muted">{c.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Block>

          <Block id="outcomes" num="10" title="Results & outcomes">
            <Reveal>
              <p className="max-w-2xl text-muted">
                {project.outcomesIntro ?? "As a concept, this project has no production results to report, and I won't invent any. These are the metrics I would use to measure success in a real deployment:"}
              </p>
            </Reveal>
            <Stagger className="mt-6 grid gap-3 md:grid-cols-3">
              {project.metrics.map((m) => (
                <RevealItem key={m}>
                  <div className="card flex h-full gap-3 p-5 text-[15px]">
                    <Icon name="target" size={18} className="mt-0.5 shrink-0 text-accent" />
                    {m}
                  </div>
                </RevealItem>
              ))}
            </Stagger>
          </Block>
        </div>
      </div>

      {/* Prev / next */}
      <nav aria-label="More projects" className="container-x mt-10">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {[
            { p: prev, dir: 'Previous' },
            { p: next, dir: 'Next' },
          ].map(({ p, dir }) => (
            <Link key={dir} to={`/projects/${p.slug}`} className={cn('group bg-bg p-6 transition-colors hover:bg-surface sm:p-8', dir === 'Next' && 'sm:text-right')}>
              <span className={cn('eyebrow flex items-center gap-2', dir === 'Next' && 'sm:justify-end')}>
                {dir === 'Previous' && <Icon name="arrowLeft" size={13} />}
                {dir} project
                {dir === 'Next' && <Icon name="arrowRight" size={13} />}
              </span>
              <span className="mt-3 block text-2xl font-semibold tracking-[-0.03em] transition-colors group-hover:text-accent sm:text-3xl">{p.name}</span>
              <span className="mt-1 block text-sm text-muted">{p.category}</span>
            </Link>
          ))}
        </div>
      </nav>
    </article>
  )
}
