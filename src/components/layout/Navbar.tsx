import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Icon } from '@/components/ui/Icon'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'
import { useSectionLink } from '@/lib/scroll'
import { navLinks } from './navLinks'

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState('home')
  useEffect(() => {
    if (!enabled) return
    const ids = navLinks.map((l) => l.id)
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const visible = new Map<string, number>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0))
        let best = 'home'
        let bestRatio = 0
        ids.forEach((id) => {
          const r = visible.get(id) ?? 0
          if (r > bestRatio) {
            best = id
            bestRatio = r
          }
        })
        if (bestRatio > 0) setActive(best)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01, 0.25, 0.5, 1] },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [enabled])
  return active
}

export function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const active = useActiveSection(isHome)
  const go = useSectionLink()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded-md bg-fg px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
        <div className="container-x">
          <div
            className={cn(
              'enter flex h-14 items-center justify-between rounded-full border pl-5 pr-2 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500',
              scrolled || open
                ? 'border-line bg-surface/80 shadow-[0_10px_40px_-14px_rgba(15,20,30,0.18)] backdrop-blur-xl'
                : 'border-transparent bg-transparent',
            )}
          >
            <Link to="/" onClick={go('#top')} className="group flex items-center gap-2.5">
              <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-fg text-[13px] font-bold tracking-tight text-bg transition-transform duration-500 group-hover:rotate-[360deg]">
                zb
              </span>
              <span className="sr-only sm:not-sr-only sm:block sm:text-[15px] sm:font-medium sm:tracking-[-0.02em]">{profile.shortName}</span>
            </Link>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {navLinks.map((l) => {
                  const isActive = isHome && active === l.id
                  return (
                    <li key={l.id}>
                      <a
                        href={l.hash === '#top' ? '/' : `/${l.hash}`}
                        onClick={go(l.hash)}
                        aria-current={isActive ? 'location' : undefined}
                        className={cn('relative block rounded-full px-3.5 py-2 text-[13.5px] transition-colors', isActive ? 'text-fg' : 'text-muted hover:text-fg')}
                      >
                        {isActive && (
                          <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-fg/[0.07]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                        )}
                        <span className="relative">{l.label}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <a
                href={profile.cvUrl}
                download
                className="hidden h-10 items-center gap-2 rounded-full bg-fg px-4 text-[13px] font-medium text-bg transition hover:bg-fg/85 sm:inline-flex"
              >
                <Icon name="download" size={15} /> Download CV
              </a>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="grid size-10 place-items-center rounded-full border border-line-strong text-fg lg:hidden"
              >
                <Icon name={open ? 'x' : 'menu'} size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav aria-label="Mobile" className="container-x flex h-full flex-col pb-10 pt-28">
              <ul className="flex flex-col">
                {navLinks.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-line"
                  >
                    <a
                      href={l.hash === '#top' ? '/' : `/${l.hash}`}
                      onClick={(e) => {
                        setOpen(false)
                        go(l.hash)(e)
                      }}
                      className="flex items-center justify-between py-4 text-[28px] font-medium tracking-[-0.03em]"
                    >
                      {l.label}
                      <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-auto flex flex-col gap-3">
                <a href={profile.cvUrl} download className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-fg font-medium text-bg">
                  <Icon name="download" size={16} /> Download CV
                </a>
                <a href={`mailto:${profile.email}`} className="text-center text-sm text-muted">{profile.email}</a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
