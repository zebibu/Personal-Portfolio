import { useState } from 'react'
import { previews } from '@/components/previews'
import type { Project, Shot } from '@/data/projects'
import { cn } from '@/lib/cn'
import { BrowserFrame, ScaledFrame } from './Frames'

/** Renders a project's product UI inside the right device chrome, scaled to fit. */
export function ProductPreview({
  slug,
  view,
  interactive = false,
  onViewChange,
  className,
  chrome = true,
  lazy = true,
}: {
  slug: string
  view?: string
  interactive?: boolean
  onViewChange?: (v: string) => void
  className?: string
  chrome?: boolean
  lazy?: boolean
}) {
  const entry = previews[slug]
  const [local, setLocal] = useState(view ?? entry?.cover)
  if (!entry) return null
  const current = view ?? local
  const change = onViewChange ?? setLocal
  const { Component, width, height, url } = entry

  const frame = (
    <ScaledFrame width={width} height={height} interactive={interactive} lazy={lazy}>
      <Component view={current} onViewChange={interactive ? change : undefined} interactive={interactive} />
    </ScaledFrame>
  )

  if (!chrome || !url) return <div className={className}>{frame}</div>
  // Reflect the active screen in the address bar, e.g. app.nexuserp.demo/inventory
  const shownUrl = url.includes('/') ? `${url.slice(0, url.lastIndexOf('/'))}/${current}` : url
  return (
    <BrowserFrame url={shownUrl} className={className}>
      {frame}
    </BrowserFrame>
  )
}

/** A screenshot of a live project, in browser chrome or (for phone shots) a phone on a soft stage. */
export function ShotView({ shot, name, className, eager = false }: { shot: Shot; name: string; className?: string; eager?: boolean }) {
  const img = (
    <img
      src={shot.src}
      alt={`${name}: ${shot.label}`}
      width={shot.width}
      height={shot.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className="block h-auto w-full"
    />
  )
  if (shot.device === 'phone') {
    return (
      <div className={cn('flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-line bg-surface-2', className)}>
        <div className={cn('flex items-center justify-center', shot.src2 ? 'w-[58%] gap-[6%]' : 'w-[26%] min-w-[140px]')}>
          {[img, shot.src2 && <img src={shot.src2} alt="" width={shot.width} height={shot.height} loading={eager ? 'eager' : 'lazy'} decoding="async" className="block h-auto w-full" />]
            .filter(Boolean)
            .map((el, i) => (
              <div key={i} className={cn('keep-light rounded-[26px] border border-black/20 bg-[#0b0c0e] p-[5px] shadow-[0_30px_60px_-20px_rgba(15,20,30,0.45)]', shot.src2 && 'w-1/2', shot.src2 && i === 1 && 'translate-y-[6%]')}>
                <div className="overflow-hidden rounded-[21px] bg-white">{el}</div>
              </div>
            ))}
        </div>
      </div>
    )
  }
  return (
    <BrowserFrame url={shot.url} className={className}>
      {img}
    </BrowserFrame>
  )
}

/** The visual for any project: its built-in demo, or a screenshot for live projects. */
export function ProjectVisual({ project, view, className, lazy = true }: { project: Project; view?: string; className?: string; lazy?: boolean }) {
  if (!view && project.site) return <ShotView shot={project.site} name={project.name} className={className} eager={!lazy} />
  if (previews[project.slug]) return <ProductPreview slug={project.slug} view={view} className={className} lazy={lazy} />
  const shots = project.shots ?? []
  const shot = shots.find((s) => s.id === view) ?? shots[0]
  return shot ? <ShotView shot={shot} name={project.name} className={className} eager={!lazy} /> : null
}
