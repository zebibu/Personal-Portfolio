import { Icon } from '@/components/ui/Icon'
import { MagneticButton } from '@/components/ui/MagneticButton'

export function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-center justify-center pt-24 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-none tracking-[-0.05em] text-gradient">This page doesn’t exist.</h1>
      <p className="mt-5 max-w-md text-muted">The link may be broken, or the page may have moved. Head back to the homepage to explore projects and case studies.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <MagneticButton to="/"><Icon name="arrowLeft" size={16} /> Back to home</MagneticButton>
        <MagneticButton to="/#projects" variant="ghost">View projects</MagneticButton>
      </div>
    </section>
  )
}
