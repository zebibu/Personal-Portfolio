import { type ReactNode, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { useIsomorphicLayoutEffect } from '@/lib/useIsomorphicLayoutEffect'

/**
 * Renders children at a fixed design size and scales them to fit the container width.
 * Lets detailed product UIs (designed at desktop size) display crisply at any card size.
 */
export function ScaledFrame({
  width,
  height,
  children,
  className,
  interactive = false,
  maxScale = 1,
  lazy = false,
}: {
  width: number
  height: number
  children: ReactNode
  className?: string
  interactive?: boolean
  maxScale?: number
  /** Mount children only when the frame nears the viewport (keeps hydration cheap). */
  lazy?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState<number | null>(null)
  const [mounted, setMounted] = useState(!lazy)

  useEffect(() => {
    if (mounted || !ref.current) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setMounted(true)
          io.disconnect()
        }
      },
      { rootMargin: '600px 0px' },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [mounted])

  useIsomorphicLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setScale(Math.min(maxScale, el.clientWidth / width))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [width, maxScale])

  return (
    <div
      ref={ref}
      className={cn('theme-dark relative w-full overflow-hidden', className)}
      style={{ aspectRatio: `${width} / ${height}`, maxWidth: maxScale < 1 ? width * maxScale : undefined }}
    >
      <div
        className={cn('absolute left-0 top-0 origin-top-left transition-opacity duration-500', !interactive && 'pointer-events-none select-none')}
        style={{ width, height, transform: `scale(${scale ?? 0.5})`, opacity: scale === null || !mounted ? 0 : 1 }}
        aria-hidden={interactive ? undefined : true}
        inert={interactive ? undefined : true}
      >
        {mounted ? children : null}
      </div>
    </div>
  )
}

export function BrowserFrame({ url, children, className }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn('theme-dark overflow-hidden rounded-xl border border-line-strong bg-[#0b0d10] shadow-[0_30px_80px_-24px_rgba(15,20,30,0.45)]', className)}>
      <div className="flex h-9 items-center gap-3 border-b border-line bg-[#111317] px-3.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto flex h-5.5 w-full max-w-[280px] items-center justify-center gap-1.5 rounded-md bg-white/[0.05] px-3 font-mono text-[10.5px] text-subtle">
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <span className="truncate">{url}</span>
        </div>
        <div className="w-[42px]" aria-hidden="true" />
      </div>
      {children}
    </div>
  )
}

export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'theme-dark relative rounded-[46px] border border-black/20 bg-[#050506] p-[10px] shadow-[0_40px_80px_-24px_rgba(15,20,30,0.5),inset_0_0_0_1px_rgba(255,255,255,0.06)]',
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[37px] bg-black">
        <div className="absolute left-1/2 top-2.5 z-20 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" aria-hidden="true" />
        {children}
      </div>
    </div>
  )
}
