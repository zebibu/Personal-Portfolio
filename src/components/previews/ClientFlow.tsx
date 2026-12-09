import { useState, type DragEvent } from 'react'
import { AreaChart, BarChart } from '@/components/charts/Charts'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Avatar, Btn, Kpi, PageTitle, Panel, Status, eur, type PreviewProps, type View } from './kit'

const HUE = '#a78bff'

export const clientflowViews: View[] = [
  { id: 'pipeline', label: 'Pipeline', icon: 'layout' },
  { id: 'customer', label: 'Customers', icon: 'users' },
  { id: 'analytics', label: 'Analytics', icon: 'chart' },
]

const stages = [
  { id: 'lead', label: 'New lead', color: '#8b93a1' },
  { id: 'qualified', label: 'Qualified', color: '#7090ff' },
  { id: 'proposal', label: 'Proposal', color: '#a78bff' },
  { id: 'negotiation', label: 'Negotiation', color: '#f5b84b' },
  { id: 'won', label: 'Won', color: '#3ecf8e' },
]

type Deal = { id: string; company: string; value: number; owner: string; stage: string; days: number; tag?: string }

const initialDeals: Deal[] = [
  { id: 'd1', company: 'Garda Logistics', value: 24000, owner: 'Sara Conti', stage: 'lead', days: 2 },
  { id: 'd2', company: 'Orobie Foods', value: 12500, owner: 'Luca Moretti', stage: 'lead', days: 5, tag: 'Inbound' },
  { id: 'd3', company: 'Brixia Medical', value: 48000, owner: 'Sara Conti', stage: 'qualified', days: 3 },
  { id: 'd4', company: 'Iseo Textiles', value: 18200, owner: 'Marco Ferri', stage: 'qualified', days: 11, tag: 'Follow up' },
  { id: 'd5', company: 'Valcamonica Energy', value: 86000, owner: 'Luca Moretti', stage: 'proposal', days: 4 },
  { id: 'd6', company: 'Franciacorta Wines', value: 32400, owner: 'Sara Conti', stage: 'proposal', days: 8 },
  { id: 'd7', company: 'Mella Robotics', value: 120000, owner: 'Marco Ferri', stage: 'negotiation', days: 6, tag: 'Hot' },
  { id: 'd8', company: 'Adamello Outdoor', value: 15800, owner: 'Luca Moretti', stage: 'won', days: 1 },
  { id: 'd9', company: 'Lumezzane Steel', value: 64000, owner: 'Sara Conti', stage: 'won', days: 2 },
]

const ownerColor: Record<string, string> = { 'Sara Conti': '#c4b5ff', 'Luca Moretti': '#93abff', 'Marco Ferri': '#7fe3b5' }

const timeline = [
  { icon: 'phone' as const, title: 'Call with Giulia Rossi (Head of Ops)', body: 'Discussed rollout for 3 warehouses. Wants pricing for 40 seats.', time: 'Today · 10:24', who: 'Sara Conti' },
  { icon: 'mail' as const, title: 'Proposal v2 sent', body: 'Updated proposal with annual billing discount.', time: 'Yesterday · 16:02', who: 'Sara Conti' },
  { icon: 'calendar' as const, title: 'Demo meeting', body: 'Product demo with operations and IT. Positive feedback on reporting.', time: 'Mon · 11:00', who: 'Luca Moretti' },
  { icon: 'layers' as const, title: 'Stage changed: Qualified → Proposal', body: 'Budget confirmed for Q1.', time: 'Last week', who: 'System' },
]

export function ClientFlowPreview({ view = 'pipeline', onViewChange, interactive }: PreviewProps) {
  const [deals, setDeals] = useState(initialDeals)
  const [dragId, setDragId] = useState<string | null>(null)
  const [over, setOver] = useState<string | null>(null)
  const [announce, setAnnounce] = useState('')

  const move = (id: string, stage: string) => {
    setDeals((all) => all.map((d) => (d.id === id ? { ...d, stage, days: 0 } : d)))
    const deal = deals.find((d) => d.id === id)
    const label = stages.find((s) => s.id === stage)?.label
    if (deal && label) setAnnounce(`${deal.company} moved to ${label}`)
  }
  const advance = (d: Deal) => {
    const i = stages.findIndex((s) => s.id === d.stage)
    if (i < stages.length - 1) move(d.id, stages[i + 1].id)
  }
  const onDrop = (e: DragEvent, stage: string) => {
    e.preventDefault()
    const id = e.dataTransfer.getData('text/plain') || dragId
    if (id) move(id, stage)
    setDragId(null)
    setOver(null)
  }

  const pipelineTotal = deals.filter((d) => d.stage !== 'won').reduce((s, d) => s + d.value, 0)
  const wonTotal = deals.filter((d) => d.stage === 'won').reduce((s, d) => s + d.value, 0)

  return (
    <AppShell brand="ClientFlow" hue={HUE} views={clientflowViews} active={view} onNav={onViewChange} interactive={interactive} user="SC" search="Search deals, contacts…" extraNav={[{ label: 'Reminders', icon: 'bell' }, { label: 'Contacts', icon: 'book' }]}>
      <p className="sr-only" aria-live="polite">{announce}</p>
      {view === 'pipeline' && (
        <div className="flex h-full flex-col">
          <PageTitle
            title="Sales pipeline"
            sub={`Open pipeline ${eur(pipelineTotal)} · Won this quarter ${eur(wonTotal)}`}
            actions={
              <>
                <Btn ghost interactive={interactive}><Icon name="filter" size={13} /> My deals</Btn>
                <Btn hue={HUE} interactive={interactive}><Icon name="plus" size={13} /> New deal</Btn>
              </>
            }
          />
          <div className="grid min-h-0 flex-1 grid-cols-5 gap-3">
            {stages.map((s) => {
              const col = deals.filter((d) => d.stage === s.id)
              return (
                <div
                  key={s.id}
                  onDragOver={(e) => {
                    e.preventDefault()
                    setOver(s.id)
                  }}
                  onDragLeave={() => setOver((o) => (o === s.id ? null : o))}
                  onDrop={(e) => onDrop(e, s.id)}
                  className={cn(
                    'flex min-h-0 flex-col rounded-xl border bg-white/[0.015] p-2.5 transition-colors',
                    over === s.id ? 'border-[color:var(--hue)]/60 bg-white/[0.04]' : 'border-white/[0.05]',
                  )}
                >
                  <div className="mb-2.5 flex items-center gap-2 px-1">
                    <span className="size-2 rounded-full" style={{ background: s.color }} />
                    <span className="text-[12px] font-medium text-white/80">{s.label}</span>
                    <span className="ml-auto rounded bg-white/[0.06] px-1.5 font-mono text-[10.5px] text-white/60">{col.length}</span>
                  </div>
                  <p className="mb-2 px-1 font-mono text-[10.5px] text-white/55">{eur(col.reduce((t, d) => t + d.value, 0))}</p>
                  <div className="flex flex-col gap-2">
                    {col.map((d) => (
                      <article
                        key={d.id}
                        draggable={interactive}
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', d.id)
                          setDragId(d.id)
                        }}
                        onDragEnd={() => setDragId(null)}
                        className={cn(
                          'group rounded-lg border border-white/[0.07] bg-[#13161b] p-3 shadow-sm transition',
                          interactive && 'cursor-grab active:cursor-grabbing hover:border-white/15',
                          dragId === d.id && 'opacity-40',
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[12.5px] font-medium leading-snug text-white">{d.company}</p>
                          {s.id !== 'won' && (
                            <button
                              type="button"
                              tabIndex={interactive ? 0 : -1}
                              onClick={() => advance(d)}
                              aria-label={`Move ${d.company} to next stage`}
                              className="grid size-5 shrink-0 place-items-center rounded text-white/50 opacity-0 transition group-hover:opacity-100 hover:bg-white/10 hover:text-white focus-visible:opacity-100"
                            >
                              <Icon name="arrowRight" size={12} />
                            </button>
                          )}
                        </div>
                        <p className="mt-1 text-[13px] font-semibold tabular-nums" style={{ color: s.color }}>{eur(d.value)}</p>
                        <div className="mt-2.5 flex items-center gap-2">
                          <Avatar name={d.owner} color={ownerColor[d.owner]} />
                          {d.tag && <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] text-white/55">{d.tag}</span>}
                          <span className="ml-auto font-mono text-[10px] text-white/50">{d.days}d</span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {view === 'customer' && (
        <div className="grid h-full grid-cols-[300px_1fr] gap-4">
          <Panel className="flex flex-col">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-xl text-[16px] font-bold text-black" style={{ background: HUE }}>VE</span>
              <div>
                <p className="text-[15px] font-semibold">Valcamonica Energy</p>
                <p className="text-[11.5px] text-white/60">Renewable energy · 220 employees</p>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Status tone="violet">Proposal</Status>
              <Status tone="green">Healthy</Status>
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-[12px]">
              {[
                ['Deal value', '€86,000'],
                ['Probability', '60%'],
                ['Owner', 'Luca Moretti'],
                ['Close date', '20 Jan'],
                ['Lifetime value', '€142,000'],
                ['Source', 'Referral'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-white/58">{k}</dt>
                  <dd className="mt-0.5 text-white/90">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mb-2 mt-6 text-[11px] uppercase tracking-wide text-white/55">Contacts</p>
            {[
              ['Giulia Rossi', 'Head of Operations'],
              ['Paolo Bianchi', 'IT Manager'],
              ['Elena Galli', 'CFO'],
            ].map(([n, r]) => (
              <div key={n} className="flex items-center gap-2.5 border-t border-white/[0.05] py-2.5">
                <Avatar name={n} color="#c4b5ff" />
                <div>
                  <p className="text-[12px] text-white/90">{n}</p>
                  <p className="text-[11px] text-white/58">{r}</p>
                </div>
              </div>
            ))}
          </Panel>
          <div className="flex min-h-0 flex-col gap-4">
            <div className="grid grid-cols-3 gap-3">
              <Kpi label="Next follow-up" value="Thu 10:00" />
              <Kpi label="Touchpoints (30d)" value="14" delta={22} />
              <Kpi label="Days in stage" value="4" />
            </div>
            <Panel title="Activity timeline" className="min-h-0 flex-1">
              <ol className="relative ml-2 border-l border-white/[0.08]">
                {timeline.map((t) => (
                  <li key={t.title} className="relative mb-5 pl-6 last:mb-0">
                    <span className="absolute -left-[13px] top-0 grid size-6 place-items-center rounded-full border border-white/10 bg-[#13161b]" style={{ color: HUE }}>
                      <Icon name={t.icon} size={12} />
                    </span>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-[12.5px] font-medium text-white/90">{t.title}</p>
                      <span className="shrink-0 font-mono text-[10.5px] text-white/55">{t.time}</span>
                    </div>
                    <p className="mt-1 text-[12px] text-white/50">{t.body}</p>
                    <p className="mt-1 text-[11px] text-white/50">{t.who}</p>
                  </li>
                ))}
              </ol>
            </Panel>
          </div>
        </div>
      )}

      {view === 'analytics' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="Sales analytics" sub="Q4 · all teams" />
          <div className="grid grid-cols-4 gap-3">
            <Kpi label="Win rate" value="31%" delta={4.2} />
            <Kpi label="Avg. sales cycle" value="38 days" delta={-6} />
            <Kpi label="Pipeline velocity" value="€9.4K/day" delta={11} />
            <Kpi label="Forecast (Q4)" value="€412K" delta={8} />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-3 gap-3">
            <Panel title="Closed revenue by week" className="col-span-2">
              <AreaChart data={[18, 22, 19, 27, 31, 26, 34, 38, 36, 44, 41, 52]} color={HUE} height={210} width={640} labels={['W1', 'W3', 'W5', 'W7', 'W9', 'W12']} />
            </Panel>
            <Panel title="Team performance">
              <ul className="flex flex-col gap-4">
                {[
                  ['Sara Conti', 142, 38],
                  ['Marco Ferri', 118, 29],
                  ['Luca Moretti', 101, 27],
                ].map(([n, v, a]) => (
                  <li key={n as string}>
                    <div className="flex items-center gap-2">
                      <Avatar name={n as string} color={ownerColor[n as string]} />
                      <span className="text-[12.5px] text-white/85">{n}</span>
                      <span className="ml-auto text-[12px] tabular-nums">€{v}K</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="h-full rounded-full" style={{ width: `${((v as number) / 142) * 100}%`, background: HUE }} />
                    </div>
                    <p className="mt-1 text-[10.5px] text-white/55">{a} activities this week</p>
                  </li>
                ))}
              </ul>
              <div className="mt-5 h-[80px]">
                <BarChart data={[24, 31, 28, 35, 40, 22, 12]} color={HUE} height={80} highlight={4} />
              </div>
              <p className="mt-1 font-mono text-[10px] text-white/55">Activities · Mon–Sun</p>
            </Panel>
          </div>
        </div>
      )}
    </AppShell>
  )
}
