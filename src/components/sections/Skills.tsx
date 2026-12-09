import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Icon, type IconName } from '@/components/ui/Icon'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { skillGroups, type SkillGroup } from '@/data/skills'
import { cn } from '@/lib/cn'

const icons: Record<string, IconName> = {
  solutions: 'target',
  frontend: 'layout',
  mobile: 'smartphone',
  backend: 'server',
  database: 'database',
  cloud: 'cloud',
  tools: 'wrench',
}

function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  const [active, setActive] = useState<string | null>(null)
  const current = group.skills.find((s) => s.name === active)
  return (
    <Reveal delay={index * 0.06} className={cn('h-full', group.wide && 'md:col-span-2')}>
      <SpotlightCard className="flex h-full flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between">
          <span className="grid size-11 place-items-center rounded-xl border border-line bg-fg/[0.03] text-accent">
            <Icon name={icons[group.id] ?? 'code'} size={20} />
          </span>
          <span className="font-mono text-xs text-subtle">{String(group.skills.length).padStart(2, '0')} skills</span>
        </div>
        <h3 className="mt-6 text-xl font-semibold tracking-[-0.03em]">{group.title}</h3>
        <p className="mt-1.5 text-sm text-muted">{group.description}</p>
        <ul className="mt-6 flex flex-wrap gap-2" onMouseLeave={() => setActive(null)}>
          {group.skills.map((s) => (
            <li key={s.name}>
              <button
                type="button"
                onMouseEnter={() => setActive(s.name)}
                onFocus={() => setActive(s.name)}
                onBlur={() => setActive(null)}
                aria-describedby={active === s.name ? `note-${group.id}` : undefined}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border py-1.5 pl-2.5 pr-3.5 text-[13px] transition-all duration-300',
                  active === s.name
                    ? 'border-accent/60 bg-accent-soft text-fg shadow-[0_0_24px_-6px_rgba(59,91,242,0.35)]'
                    : 'border-line-strong bg-fg/[0.02] text-fg/85 hover:border-fg/25',
                )}
              >
                {s.logo ? (
                  <img src={s.logo} alt="" width={16} height={16} loading="lazy" decoding="async" className="size-4 shrink-0" />
                ) : s.glyph ? (
                  <Icon name={s.glyph} size={15} className="shrink-0 text-accent" />
                ) : null}
                {s.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <div className="relative min-h-[46px] overflow-hidden rounded-xl border border-line bg-fg/[0.03] px-4 py-3 text-sm">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={current?.name ?? 'hint'}
                id={`note-${group.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className={current ? 'text-muted' : 'text-subtle'}
              >
                {current ? (
                  <>
                    <span className="font-medium text-fg">{current.name}</span> · {current.note}
                  </>
                ) : (
                  'Hover or focus a technology to see how I use it.'
                )}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </SpotlightCard>
    </Reveal>
  )
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="skills-title"
          index="03"
          eyebrow="Technical skills"
          title="A modern, end-to-end toolkit."
          description="The products I build and the technologies I use to take them from idea to production, grouped by where they sit in the stack."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {skillGroups.map((g, i) => (
            <SkillCard key={g.id} group={g} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
