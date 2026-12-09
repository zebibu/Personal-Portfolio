import { type HTMLAttributes, type PointerEvent, useRef } from 'react'
import { cn } from '@/lib/cn'

/** Card with a cursor-following border glow (see `.spotlight` utility). */
export function SpotlightCard({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <div ref={ref} onPointerMove={onMove} className={cn('card spotlight', className)} {...rest}>
      {children}
    </div>
  )
}
