import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { Icon, type IconName } from '@/components/ui/Icon'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tag } from '@/components/ui/Tag'
import { achievements, timeline, type TimelineEntry } from '@/data/experience'
import { profile } from '@/data/profile'

const kindMeta: Record<TimelineEntry['kind'], { icon: IconName; label: string }> = {
  work: { icon: 'briefcase', label: 'Experience' },
  education: { icon: 'graduation', label: 'Education' },
  training: { icon: 'code', label: 'Training' },
  exchange: { icon: 'globe', label: 'Exchange' },
}

export function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="experience-title"
          index="04"
          eyebrow="Experience & education"
          title="Six years of building software."
          description="Web, mobile and cloud systems since 2019, alongside an engineering education in Ethiopia, Italy and Portugal."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
          <ol ref={ref} className="relative">
            <div aria-hidden="true" className="absolute bottom-2 left-[19px] top-2 w-px bg-line" />
            <motion.div aria-hidden="true" style={{ scaleY }} className="absolute bottom-2 left-[19px] top-2 w-px origin-top bg-gradient-to-b from-accent via-accent to-[#7a3cf0]" />
            {timeline.map((e, i) => {
              const meta = kindMeta[e.kind]
              return (
                <li key={`${e.org}-${i}`} className="relative pb-12 pl-16 last:pb-0">
                  <span className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-line-strong bg-bg text-accent">
                    <Icon name={meta.icon} size={17} />
                  </span>
                  <Reveal>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="eyebrow">{meta.label}</span>
                      {e.period && <span className="font-mono text-xs text-subtle">· {e.period}</span>}
                    </div>
                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em]">{e.role}</h3>
                    <p className="mt-1 text-muted">{e.org} <span className="text-subtle">· {e.place}</span></p>
                    <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-muted">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span className="mt-[9px] size-1 shrink-0 rounded-full bg-subtle" aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    {e.tags && (
                      <ul className="mt-4 flex flex-wrap gap-1.5">{e.tags.map((t) => <li key={t}><Tag>{t}</Tag></li>)}</ul>
                    )}
                  </Reveal>
                </li>
              )
            })}
          </ol>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <div className="card p-6">
                <p className="eyebrow flex items-center gap-2"><Icon name="award" size={14} /> Awards & certificates</p>
                <ul className="mt-5 space-y-4">
                  {achievements.map((a) => (
                    <li key={a.title} className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium">{a.title}</p>
                        <p className="mt-0.5 text-sm text-subtle">{a.detail}</p>
                      </div>
                      <span className="font-mono text-xs text-subtle">{a.year}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="card p-6">
                <p className="eyebrow flex items-center gap-2"><Icon name="globe" size={14} /> Languages</p>
                <ul className="mt-5 space-y-3">
                  {profile.languages.map((l) => (
                    <li key={l.name} className="flex justify-between text-sm">
                      <span>{l.name}</span>
                      <span className="text-subtle">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <a href={profile.cvUrl} download className="group card flex items-center justify-between p-6 transition-colors hover:bg-fg/[0.04]">
                <div>
                  <p className="font-medium">Full CV</p>
                  <p className="mt-0.5 text-sm text-subtle">PDF · download</p>
                </div>
                <span className="grid size-10 place-items-center rounded-full border border-line-strong transition-transform duration-500 group-hover:translate-y-0.5">
                  <Icon name="download" size={16} />
                </span>
              </a>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  )
}
