import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { type ReactNode, type PointerEvent, type MouseEvent, useRef } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost'
type Common = { children: ReactNode; variant?: Variant; className?: string; strength?: number; size?: 'md' | 'lg' }
type AsLink = Common & { to: string; href?: never; download?: never; onClick?: (e: MouseEvent<HTMLElement>) => void; type?: never; disabled?: never }
type AsAnchor = Common & { href: string; to?: never; download?: boolean | string; onClick?: (e: MouseEvent<HTMLElement>) => void; type?: never; disabled?: never; external?: boolean }
type AsButton = Common & { to?: never; href?: never; download?: never; onClick?: (e: MouseEvent<HTMLElement>) => void; type?: 'button' | 'submit'; disabled?: boolean }
export type MagneticButtonProps = AsLink | AsAnchor | AsButton

const base =
  'group relative inline-flex shrink-0 select-none items-center whitespace-nowrap justify-center gap-2 overflow-hidden rounded-full font-medium tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow] duration-300 disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  primary:
    'bg-fg text-bg hover:bg-fg/85 shadow-[0_8px_24px_-10px_rgba(15,20,30,0.45)] hover:shadow-[0_12px_32px_-10px_rgba(59,91,242,0.45)]',
  secondary: 'bg-accent-solid text-white font-semibold hover:bg-accent-strong shadow-[0_8px_24px_-10px_rgba(59,91,242,0.7)]',
  ghost: 'border border-line-strong bg-fg/[0.02] text-fg hover:border-fg/25 hover:bg-fg/[0.06]',
}

const sizes = { md: 'h-11 px-5 text-sm', lg: 'h-13 px-7 text-[15px]' }

/** Button that subtly follows the cursor. Falls back to a normal button on touch / reduced motion. */
export function MagneticButton(props: MagneticButtonProps) {
  const { children, variant = 'primary', className, strength = 0.25, size = 'md' } = props
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  const onMove = (e: PointerEvent) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  const cls = cn(base, variants[variant], sizes[size], className)
  const inner = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {variant !== 'ghost' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
      )}
    </>
  )

  let el: ReactNode
  if ('to' in props && props.to) {
    el = (
      <Link to={props.to} className={cls} onClick={props.onClick}>
        {inner}
      </Link>
    )
  } else if ('href' in props && props.href) {
    const external = (props as AsAnchor).external
    el = (
      <a
        href={props.href}
        className={cls}
        download={props.download}
        onClick={props.onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    )
  } else {
    const b = props as AsButton
    el = (
      <button type={b.type ?? 'button'} className={cls} onClick={b.onClick} disabled={b.disabled}>
        {inner}
      </button>
    )
  }

  return (
    <motion.span
      ref={ref}
      className="inline-flex"
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {el}
    </motion.span>
  )
}
