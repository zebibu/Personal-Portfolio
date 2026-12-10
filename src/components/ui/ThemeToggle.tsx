import { useEffect, useState } from 'react'
import { cn } from '@/lib/cn'

/** Shared with the concept websites, so a visitor's choice carries over between them. */
const KEY = 'concept-theme'

export function ThemeToggle({ className }: { className?: string }) {
  // null until mounted: the prerendered HTML does not know the visitor's choice.
  const [dark, setDark] = useState<boolean | null>(null)

  useEffect(() => setDark(document.documentElement.classList.contains('dark')), [])

  const toggle = () => {
    const root = document.documentElement
    const next = !root.classList.contains('dark')
    root.classList.add('theme-anim')
    root.classList.toggle('dark', next)
    try {
      localStorage.setItem(KEY, next ? 'dark' : 'light')
    } catch {
      /* storage blocked: the choice lasts for this page only */
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#0b0d12' : '#f7f8fa')
    setDark(next)
    window.dispatchEvent(new Event('themechange'))
    window.setTimeout(() => root.classList.remove('theme-anim'), 450)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={dark ?? false}
      title={dark ? 'Light mode' : 'Dark mode'}
      className={cn(
        'relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border border-line-strong text-fg transition-colors hover:bg-fg/[0.06]',
        className,
      )}
    >
      {/* Sun shows in dark mode, moon in light mode; CSS decides so there is no flash before hydration. */}
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
        className="absolute rotate-90 scale-50 opacity-0 transition-all duration-500 dark:rotate-0 dark:scale-100 dark:opacity-100"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="absolute rotate-0 scale-100 opacity-100 transition-all duration-500 dark:-rotate-90 dark:scale-50 dark:opacity-0"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    </button>
  )
}
