import { useEffect, useRef } from 'react'

/**
 * Interactive constellation background. Particles drift slowly and connect when close;
 * the cursor gently pulls nearby points and lights up links. Pauses off-screen and
 * renders a single static frame for reduced-motion users.
 */
export function ParticleField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let w = 0
    let h = 0
    let raf = 0
    let running = false
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const mouse = { x: -9999, y: -9999, active: false }
    type P = { x: number; y: number; vx: number; vy: number; r: number }
    let pts: P[] = []

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const coarse = window.matchMedia('(pointer: coarse)').matches
      const count = Math.min(coarse ? 40 : 110, Math.floor((w * h) / (coarse ? 22000 : 13000)))
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.2 + 0.4,
      }))
    }

    const LINK = 130
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const dark = document.documentElement.classList.contains('dark')
      const ink = dark ? '230,236,255' : '15,20,30'
      const acc = dark ? '142,162,255' : '59,91,242'
      for (const p of pts) {
        if (!reduce) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > w) p.vx *= -1
          if (p.y < 0 || p.y > h) p.vy *= -1
          if (mouse.active) {
            const dx = mouse.x - p.x
            const dy = mouse.y - p.y
            const d = Math.hypot(dx, dy)
            if (d < 180 && d > 0.1) {
              p.x += (dx / d) * 0.35
              p.y += (dy / d) * 0.35
            }
          }
        }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < LINK) {
            const near = mouse.active && Math.hypot(mouse.x - a.x, mouse.y - a.y) < 180
            ctx.strokeStyle = near ? `rgba(${acc},${(1 - d / LINK) * 0.45})` : `rgba(${ink},${(1 - d / LINK) * (dark ? 0.1 : 0.07)})`
            ctx.lineWidth = 0.7
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      for (const p of pts) {
        const near = mouse.active && Math.hypot(mouse.x - p.x, mouse.y - p.y) < 180
        ctx.fillStyle = near ? `rgba(${acc},0.9)` : `rgba(${ink},${dark ? 0.3 : 0.25})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, near ? p.r + 0.6 : p.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = () => {
      draw()
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (running || reduce) return
      running = true
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      mouse.active = mouse.y >= 0 && mouse.y <= r.height
    }
    const onLeave = () => (mouse.active = false)

    resize()
    draw()
    const ro = new ResizeObserver(() => {
      resize()
      draw()
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()))
    io.observe(canvas)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)
    const onTheme = () => draw()
    window.addEventListener('themechange', onTheme)

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('themechange', onTheme)
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
