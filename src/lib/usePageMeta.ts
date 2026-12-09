import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { getMeta } from './seo'

/** Keeps <title> and description in sync on client-side navigation. */
export function usePageMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const meta = getMeta(pathname)
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [pathname])
}
