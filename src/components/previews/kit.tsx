import type { CSSProperties, ReactNode } from 'react'
import { Icon, type IconName } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'

/** Shared building blocks for the product UI previews (designed at 1200×760). */

export const PREVIEW_W = 1200
export const PREVIEW_H = 760

export type View = { id: string; label: string; icon: IconName }

export type PreviewProps = {
  /** Which screen to show. */
  view?: string
  /** Called when the user navigates inside the preview (interactive mode). */
  onViewChange?: (id: string) => void
  interactive?: boolean
}

export function AppShell({
  brand,
  hue,
  views,
  active,
  onNav,
  interactive,
  user = 'AM',
  children,
  search = 'Search…',
  extraNav,
}: {
  brand: string
  hue: string
  views: View[]
  active: string
  onNav?: (id: string) => void
  interactive?: boolean
  user?: string
  children: ReactNode
  search?: string
  extraNav?: { label: string; icon: IconName }[]
}) {
  return (
    <div
      className="flex h-full w-full bg-[#ffffff] text-[13px] text-fg"
      style={{ '--hue': hue } as CSSProperties}
    >
      <aside className="flex w-[210px] shrink-0 flex-col border-r border-fg/[0.09] bg-[#f7f8fa] px-3 py-4">
        <div className="mb-6 flex items-center gap-2.5 px-2">
          <span className="grid size-7 place-items-center rounded-lg text-[13px] font-bold text-white" style={{ background: hue }}>
            {brand[0]}
          </span>
          <span className="text-[14px] font-semibold tracking-tight">{brand}</span>
        </div>
        <p className="mb-2 px-2 font-mono text-[10px] uppercase tracking-[0.14em] text-fg/60">Workspace</p>
        <nav className="flex flex-col gap-0.5" aria-label={`${brand} navigation`}>
          {views.map((v) => {
            const isActive = v.id === active
            return (
              <button
                key={v.id}
                type="button"
                tabIndex={interactive ? 0 : -1}
                onClick={() => onNav?.(v.id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors',
                  isActive ? 'bg-fg/[0.07] text-fg' : 'text-fg/62 hover:bg-fg/[0.04] hover:text-fg/86',
                  !interactive && 'cursor-default',
                )}
              >
                <Icon name={v.icon} size={15} style={isActive ? { color: hue } : undefined} />
                {v.label}
              </button>
            )
          })}
          {extraNav?.map((v) => (
            <span key={v.label} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-fg/62">
              <Icon name={v.icon} size={15} />
              {v.label}
            </span>
          ))}
        </nav>
        <div className="mt-auto rounded-xl border border-fg/[0.09] bg-fg/[0.02] p-3">
          <p className="text-[11px] text-fg/66">Demo data</p>
          <p className="mt-0.5 text-[12px] text-fg/82">Portfolio concept</p>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-fg/[0.09] px-6">
          <div className="flex h-8 w-[280px] items-center gap-2 rounded-lg border border-fg/[0.09] bg-fg/[0.03] px-3 text-fg/62">
            <Icon name="search" size={14} />
            <span className="text-[12px]">{search}</span>
            <kbd className="ml-auto rounded border border-fg/10 px-1.5 font-mono text-[10px]">⌘K</kbd>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="relative grid size-8 place-items-center rounded-lg text-fg/60">
              <Icon name="bell" size={16} />
              <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full" style={{ background: hue }} />
            </span>
            <span className="grid size-8 place-items-center rounded-full bg-fg/[0.06] text-[11px] font-semibold">{user}</span>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden p-6">{children}</div>
      </div>
    </div>
  )
}

export function PageTitle({ title, sub, actions }: { title: string; sub?: string; actions?: ReactNode }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-fg">{title}</h3>
        {sub && <p className="mt-1 text-[12.5px] text-fg/66">{sub}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}

export function Panel({ className, children, title, action }: { className?: string; children: ReactNode; title?: string; action?: ReactNode }) {
  return (
    <section className={cn('rounded-xl border border-fg/[0.09] bg-fg/[0.02] p-4', className)}>
      {title && (
        <div className="mb-3 flex items-center justify-between">
          <h4 className="text-[12.5px] font-medium text-fg/82">{title}</h4>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

export function Kpi({ label, value, delta, hue, children }: { label: string; value: string; delta?: number; hue?: string; children?: ReactNode }) {
  const up = (delta ?? 0) >= 0
  return (
    <Panel className="flex flex-col">
      <p className="text-[11.5px] text-fg/66">{label}</p>
      <div className="mt-1.5 flex items-baseline gap-2">
        <span className="text-[22px] font-semibold tracking-[-0.02em] tabular-nums text-fg">{value}</span>
        {delta !== undefined && (
          <span className={cn('text-[11px] font-medium tabular-nums', up ? 'text-[#0a6e45]' : 'text-[#cf3434]')}>
            {up ? '▲' : '▼'} {Math.abs(delta)}%
          </span>
        )}
      </div>
      {children && <div className="mt-2" style={hue ? { color: hue } : undefined}>{children}</div>}
    </Panel>
  )
}

const statusColors: Record<string, string> = {
  green: 'bg-[#0d8050]/12 text-[#0a6e45]',
  amber: 'bg-[#b45309]/12 text-[#8a5208]',
  red: 'bg-[#c62f2f]/12 text-[#a82727]',
  blue: 'bg-[#3352e6]/14 text-[#2c49d8]',
  gray: 'bg-fg/[0.06] text-fg/66',
  violet: 'bg-[#6a3fe0]/14 text-[#6236d8]',
}

export function Status({ tone, children }: { tone: keyof typeof statusColors; children: ReactNode }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-medium', statusColors[tone])}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {children}
    </span>
  )
}

export function Btn({ children, hue, ghost, onClick, interactive }: { children: ReactNode; hue?: string; ghost?: boolean; onClick?: () => void; interactive?: boolean }) {
  return (
    <button
      type="button"
      tabIndex={interactive ? 0 : -1}
      onClick={onClick}
      className={cn(
        'inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[12px] font-medium transition',
        ghost ? 'border border-fg/10 text-fg/78 hover:bg-fg/[0.05]' : 'text-white hover:brightness-110',
      )}
      style={!ghost ? { background: hue } : undefined}
    >
      {children}
    </button>
  )
}

export function Avatar({ name, color }: { name: string; color?: string }) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
  return (
    <span
      className="grid size-6 shrink-0 place-items-center rounded-full text-[9.5px] font-semibold text-white"
      style={{ background: color ?? '#8a93a3' }}
      title={name}
    >
      {initials}
    </span>
  )
}

export function Seg({ options, value, onChange, interactive }: { options: string[]; value: string; onChange?: (v: string) => void; interactive?: boolean }) {
  return (
    <div className="inline-flex rounded-lg border border-fg/[0.1] bg-fg/[0.02] p-0.5" role="tablist">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="tab"
          aria-selected={o === value}
          tabIndex={interactive ? 0 : -1}
          onClick={() => onChange?.(o)}
          className={cn('whitespace-nowrap rounded-md px-2.5 py-1 text-[11.5px] transition', o === value ? 'bg-fg/[0.06] text-fg' : 'text-fg/66 hover:text-fg/78')}
        >
          {o}
        </button>
      ))}
    </div>
  )
}

export const fmt = (n: number) => n.toLocaleString('en-US')
export const eur = (n: number) => `€${n.toLocaleString('en-US')}`
export const etb = (n: number) => `Br ${Math.round(n).toLocaleString('en-US')}`
