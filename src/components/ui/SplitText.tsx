import { Fragment, createElement, type CSSProperties } from 'react'
import { cn } from '@/lib/cn'

type SplitTextProps = {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  className?: string
  /** Words (by index) rendered with the accent gradient. */
  highlight?: number[]
  delay?: number
  stagger?: number
}

/**
 * Word-by-word reveal driven by CSS (not JS), so it plays on first paint
 * from the prerendered HTML without waiting for hydration — important for LCP.
 * Screen readers get the full sentence via aria-label.
 */
export function SplitText({ text, as = 'h2', className, highlight = [], delay = 0, stagger = 0.06 }: SplitTextProps) {
  const words = text.split(' ')
  return createElement(
    as,
    { className: cn('split-text', className), 'aria-label': text },
    words.map((word, i) => (
      <Fragment key={i}>
        <span aria-hidden="true" className="split-word">
          <span
            className={cn('split-inner', highlight.includes(i) && 'text-accent-gradient')}
            style={{ animationDelay: `${delay + i * stagger}s` } as CSSProperties}
          >
            {word}
          </span>
        </span>
        {i < words.length - 1 ? ' ' : null}
      </Fragment>
    )),
  )
}
