import { Icon, type IconName } from '@/components/ui/Icon'
import { Reveal, RevealItem, Stagger } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { profile } from '@/data/profile'

const capabilities: { icon: IconName; title: string; body: string }[] = [
  { icon: 'layers', title: 'Full-stack development', body: 'End-to-end features, from schema to UI.' },
  { icon: 'layout', title: 'Frontend engineering', body: 'Component systems in React & TypeScript.' },
  { icon: 'server', title: 'Backend development', body: 'Node.js & Express services and APIs.' },
  { icon: 'database', title: 'Database architecture', body: 'Relational models built for integrity.' },
  { icon: 'code', title: 'API integration', body: 'REST, auth and third-party services.' },
  { icon: 'briefcase', title: 'ERP, CRM & POS', body: 'Business systems for real operations.' },
  { icon: 'sparkle', title: 'UI/UX implementation', body: 'Pixel-accurate, accessible interfaces.' },
  { icon: 'smartphone', title: 'Mobile apps', body: 'React Native & Expo apps that share the API.' },
  { icon: 'cloud', title: 'Cloud (AWS)', body: 'EC2, S3 and IAM, secured and monitored.' },
  { icon: 'wrench', title: 'Software architecture', body: 'Clear modules that scale with the product.' },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrow="About"
          title={<>Engineering mindset.<br className="hidden sm:block" /> Product focus.</>}
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16">
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface">
              <img
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                width={800}
                height={1112}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-top grayscale-[15%] transition duration-700 hover:grayscale-0"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg via-bg/70 to-transparent p-5 pt-20">
                <p className="text-lg font-medium tracking-[-0.02em]">{profile.name}</p>
                <p className="text-sm text-muted">{profile.title}</p>
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="card p-4">
                <dt className="flex items-center gap-1.5 text-subtle"><Icon name="mapPin" size={14} /> Based in</dt>
                <dd className="mt-1 text-fg">{profile.location}</dd>
              </div>
              <div className="card p-4">
                <dt className="flex items-center gap-1.5 text-subtle"><Icon name="graduation" size={14} /> Education</dt>
                <dd className="mt-1 text-fg">M.Sc. · B.Sc. Eng.</dd>
              </div>
              <div className="card col-span-2 p-4">
                <dt className="flex items-center gap-1.5 text-subtle"><Icon name="globe" size={14} /> Languages</dt>
                <dd className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-fg">
                  {profile.languages.map((l) => (
                    <span key={l.name}>{l.name} <span className="text-subtle">· {l.level}</span></span>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>

          <div>
            <div className="space-y-4 text-base leading-[1.75] text-muted">
              {profile.about.map((p, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p className={i === 0 ? 'text-lg font-medium leading-relaxed tracking-[-0.01em] text-fg sm:text-xl' : ''}>{p}</p>
                </Reveal>
              ))}
            </div>

            <Stagger className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2" stagger={0.05}>
              {capabilities.map((c) => (
                <RevealItem key={c.title}>
                  <SpotlightCard className="group flex h-full items-start gap-4 p-4 transition-colors hover:bg-fg/[0.035]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-fg/[0.03] text-accent transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon name={c.icon} size={18} />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-medium tracking-[-0.01em] text-fg">{c.title}</h3>
                      <p className="mt-0.5 text-sm text-subtle">{c.body}</p>
                    </div>
                  </SpotlightCard>
                </RevealItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  )
}
