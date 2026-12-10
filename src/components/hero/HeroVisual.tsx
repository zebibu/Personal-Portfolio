import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { useEffect } from 'react'
import { BrowserFrame, ScaledFrame } from '@/components/ui/Frames'
import { NexusERPPreview } from '@/components/previews/NexusERP'
import { ClientFlowPreview } from '@/components/previews/ClientFlow'
import { PREVIEW_H, PREVIEW_W } from '@/components/previews/kit'

/** Layered product windows that respond to the cursor with depth (parallax). */
export function HeroVisual() {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })

  useEffect(() => {
    if (reduce) return
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce, mx, my])

  const backX = useTransform(sx, (v) => v * -18)
  const backY = useTransform(sy, (v) => v * -14)
  const frontX = useTransform(sx, (v) => v * 26)
  const frontY = useTransform(sy, (v) => v * 20)
  const rotY = useTransform(sx, (v) => v * 6)
  const rotX = useTransform(sy, (v) => v * -5)

  return (
    <div className="relative mx-auto aspect-[1.18] w-full max-w-[620px] [perspective:1400px]" aria-hidden="true">
      <div className="absolute inset-[8%] rounded-full bg-accent/20 blur-[90px]" />
      <motion.div style={{ x: backX, y: backY, rotateY: rotY, rotateX: rotX }} className="absolute left-0 top-[4%] w-[88%] [transform-style:preserve-3d]">
        <BrowserFrame url="app.nexuserp.demo/dashboard" className="opacity-95">
          <ScaledFrame width={PREVIEW_W} height={PREVIEW_H} lazy>
            <NexusERPPreview view="dashboard" />
          </ScaledFrame>
        </BrowserFrame>
      </motion.div>
      <motion.div style={{ x: frontX, y: frontY, rotateY: rotY, rotateX: rotX }} className="absolute bottom-[2%] right-0 w-[64%] [transform-style:preserve-3d]">
        <BrowserFrame url="app.clientflow.demo/pipeline" className="shadow-[0_40px_100px_-24px_rgba(15,20,30,0.45)]">
          <ScaledFrame width={PREVIEW_W} height={PREVIEW_H} lazy>
            <ClientFlowPreview view="pipeline" />
          </ScaledFrame>
        </BrowserFrame>
      </motion.div>
      <motion.div
        style={{ x: frontX, y: backY }}
        className="absolute left-[4%] bottom-[10%] hidden rounded-2xl border border-line-strong bg-surface/90 p-3.5 shadow-2xl backdrop-blur-md sm:block"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">Selected work</p>
        <p className="mt-1 text-sm font-medium">5 live projects · 18 concepts</p>
        <div className="mt-2 flex gap-1">
          {['#1f6f5a', '#e8590c', '#5d7430', '#1d4ed8', '#7090ff', '#a78bff', '#f5b84b', '#3ecf8e', '#ff8a65', '#38c6e8', '#c6f432', '#e8e1d4'].map((c) => (
            <span key={c} className="h-1.5 w-4 rounded-full" style={{ background: c }} />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
