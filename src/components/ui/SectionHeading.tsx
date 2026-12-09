import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Reveal } from './Reveal'

type Props = {
  eyebrow: string
  index?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
  id?: string
}

export function SectionHeading({ eyebrow, index, title, description, align = 'left', className, id }: Props) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <Reveal>
        <p className={cn('eyebrow flex items-center gap-3', align === 'center' && 'justify-center')}>
          {index && <span className="text-accent">{index}</span>}
          <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 id={id} className="mt-5 text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-gradient">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.12}>
          <p className="mt-5 text-[17px] leading-relaxed text-muted">{description}</p>
        </Reveal>
      )}
    </div>
  )
}
