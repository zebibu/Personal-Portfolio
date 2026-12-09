import { useState } from 'react'
import { previews } from '@/components/previews'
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
