import Lenis from 'lenis'
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router'

type ScrollApi = { scrollTo: (target: string | number, opts?: { immediate?: boolean }) => void }
const ScrollContext = createContext<ScrollApi>({ scrollTo: () => {} })

/** Lenis smooth scrolling (disabled for reduced-motion users) + hash-aware navigation. */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenis = useRef<Lenis | null>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const l = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), autoRaf: true })
    lenis.current = l
    return () => {
      l.destroy()
      lenis.current = null
    }
  }, [])

  const scrollTo = useCallback<ScrollApi['scrollTo']>((target, opts) => {
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : null
    if (typeof target === 'string' && !el) return
    if (lenis.current) {
      // Lenis honours each section's CSS scroll-margin-top (clears the fixed navbar).
      lenis.current.scrollTo(el ?? (target as number), { immediate: opts?.immediate })
    } else if (el) {
      el.scrollIntoView({ behavior: opts?.immediate ? 'auto' : 'smooth', block: 'start' })
    } else {
      window.scrollTo({ top: target as number, behavior: opts?.immediate ? 'auto' : 'smooth' })
    }
    if (el) {
      // Move focus for keyboard & screen-reader users without a second scroll jump.
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
      el.focus({ preventScroll: true })
    }
  }, [])

  return <ScrollContext.Provider value={{ scrollTo }}>{children}</ScrollContext.Provider>
}

export const useSmoothScroll = () => useContext(ScrollContext)

/** Returns an onClick handler for "/#section" links that works from any page. */
export function useSectionLink() {
  const { scrollTo } = useSmoothScroll()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  return useCallback(
    (hash: string) => (e: React.MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
      e.preventDefault()
      if (pathname === '/') {
        if (hash === '#top') scrollTo(0)
        else scrollTo(hash)
        history.replaceState(null, '', hash === '#top' ? '/' : `/${hash}`)
      } else {
        navigate(hash === '#top' ? '/' : `/${hash}`)
      }
    },
    [pathname, navigate, scrollTo],
  )
}

/** On route change: scroll to the hash target if present, otherwise to the top. */
export function RouteScrollManager() {
  const { pathname, hash } = useLocation()
  const { scrollTo } = useSmoothScroll()
  useEffect(() => {
    if (hash) {
      const id = hash
      const t = window.setTimeout(() => scrollTo(id, { immediate: false }), 80)
      return () => window.clearTimeout(t)
    }
    scrollTo(0, { immediate: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])
  return null
}
