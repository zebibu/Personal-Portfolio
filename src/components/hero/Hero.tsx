import { GitHubIcon, Icon, LinkedInIcon } from '@/components/ui/Icon'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { SplitText } from '@/components/ui/SplitText'
import { coreStack } from '@/data/skills'
import { profile } from '@/data/profile'
import { useSectionLink } from '@/lib/scroll'
import { HeroVisual } from './HeroVisual'
import { ParticleField } from './ParticleField'

export function Hero() {
  const go = useSectionLink()
  return (
    <section id="home" aria-labelledby="hero-title" className="noise relative overflow-hidden pb-16 pt-32 sm:pt-40 lg:pb-24">
      {/* atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_30%,transparent_75%)]" />
        <div className="absolute -top-40 left-1/2 h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(59,91,242,0.22),transparent)]" />
        <div className="absolute right-[-10%] top-[30%] h-[420px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(122,60,240,0.08),transparent)]" />
        <ParticleField className="absolute inset-0 h-full w-full" />
      </div>

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <div className="enter flex flex-wrap items-center gap-3" style={{ animationDelay: '0.05s' }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-fg/[0.03] py-1 pl-1 pr-3 text-[13px] text-muted backdrop-blur">
              <img src={profile.portrait} alt="" width={24} height={24} className="size-6 rounded-full object-cover object-top" />
              {profile.name}
            </span>
            {profile.availability.show && (
              <span className="inline-flex items-center gap-2 rounded-full border border-success/25 bg-success/[0.07] px-3 py-1 text-[13px] text-success">
                <span className="size-1.5 animate-pulse-dot rounded-full bg-success" />
                {profile.availability.label}
              </span>
            )}
          </div>

          <p className="enter eyebrow mt-7" style={{ animationDelay: '0.12s' }}>
            {profile.title} · {profile.location}
          </p>

          <SplitText
            as="h1"
            text={profile.headline}
            highlight={[4, 5, 6]}
            delay={0.18}
            stagger={0.055}
            className="mt-4 text-[clamp(2.5rem,5.3vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-fg"
          />
          <span id="hero-title" className="sr-only">{profile.headline}</span>

          <p className="enter mt-7 max-w-xl text-[17px] leading-relaxed text-muted sm:text-lg" style={{ animationDelay: '0.75s' }}>
            {profile.intro}
          </p>

          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '0.85s' }}>
            <MagneticButton href="/#projects" onClick={go('#projects')} size="lg" variant="primary">
              View my projects <Icon name="arrowRight" size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </MagneticButton>
            <MagneticButton href={profile.cvUrl} download size="lg" variant="ghost">
              <Icon name="download" size={16} /> Download CV
            </MagneticButton>
            <MagneticButton href="/#contact" onClick={go('#contact')} size="lg" variant="ghost">
              <Icon name="mail" size={16} /> Contact me
            </MagneticButton>
          </div>

          <div className="enter mt-9 flex items-center gap-5 text-sm text-subtle" style={{ animationDelay: '0.95s' }}>
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-fg">
              <GitHubIcon size={17} /> GitHub
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-fg">
              <LinkedInIcon size={16} /> LinkedIn
            </a>
            <span className="hidden items-center gap-2 sm:inline-flex">
              <Icon name="mapPin" size={16} /> {profile.location}
            </span>
          </div>
        </div>

        <div className="enter" style={{ animationDelay: '0.4s' }}>
          <HeroVisual />
        </div>
      </div>

      {/* stack marquee */}
      <div className="relative mt-20 border-y border-line bg-fg/[0.012] py-5 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
          {[...coreStack, ...coreStack].map((s, i) => (
            <span key={i} className="flex items-center gap-12 whitespace-nowrap font-mono text-[13px] uppercase tracking-[0.14em] text-subtle" aria-hidden={i >= coreStack.length}>
              <span className="flex items-center gap-2.5">
                <img src={s.logo} alt="" width={18} height={18} loading="lazy" decoding="async" className="size-[18px]" />
                {s.name}
              </span>
              <span className="size-1 rounded-full bg-line-strong" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
