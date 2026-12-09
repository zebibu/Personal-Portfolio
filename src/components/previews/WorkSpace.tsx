import { useState, type FormEvent } from 'react'
import { BarChart, Ring } from '@/components/charts/Charts'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Avatar, Btn, Kpi, PageTitle, Panel, type PreviewProps, type View } from './kit'

const HUE = '#c2410c'

export const workspaceViews: View[] = [
  { id: 'board', label: 'Board', icon: 'layout' },
  { id: 'calendar', label: 'Calendar', icon: 'calendar' },
  { id: 'overview', label: 'Overview', icon: 'chart' },
]

type Task = { id: number; title: string; col: string; who: string; due: string; prio: 'High' | 'Medium' | 'Low'; label: string; files?: number; comments?: number; sub?: [number, number] }

const people: Record<string, string> = { 'Amira Hassan': '#c2410c', 'Davide Russo': '#2c49d8', 'Lena Weber': '#0a6e45', 'Tomás Silva': '#8a5208' }
const cols = [
  { id: 'todo', label: 'To do' },
  { id: 'doing', label: 'In progress' },
  { id: 'review', label: 'In review' },
  { id: 'done', label: 'Done' },
]
const prioTone = { High: 'text-[#a82727] bg-[#c62f2f]/12', Medium: 'text-[#8a5208] bg-[#b45309]/12', Low: 'text-fg/62 bg-fg/[0.06]' }

const initialTasks: Task[] = [
  { id: 1, title: 'Define onboarding flow for new clients', col: 'todo', who: 'Amira Hassan', due: 'Dec 14', prio: 'High', label: 'UX', comments: 3 },
  { id: 2, title: 'Set up staging environment', col: 'todo', who: 'Davide Russo', due: 'Dec 16', prio: 'Medium', label: 'DevOps' },
  { id: 3, title: 'Build invoice PDF export', col: 'doing', who: 'Lena Weber', due: 'Dec 12', prio: 'High', label: 'Backend', files: 2, sub: [3, 5] },
  { id: 4, title: 'Dashboard empty states', col: 'doing', who: 'Amira Hassan', due: 'Dec 13', prio: 'Low', label: 'UI', comments: 1 },
  { id: 5, title: 'API rate limiting middleware', col: 'review', who: 'Tomás Silva', due: 'Dec 11', prio: 'Medium', label: 'Backend', comments: 5, sub: [4, 4] },
  { id: 6, title: 'Accessibility audit — forms', col: 'done', who: 'Lena Weber', due: 'Dec 08', prio: 'Medium', label: 'QA', files: 1 },
  { id: 7, title: 'Sprint 14 retrospective notes', col: 'done', who: 'Davide Russo', due: 'Dec 06', prio: 'Low', label: 'Team' },
]

const deadlines: Record<number, { t: string; c: string }[]> = {
  6: [{ t: 'Sprint review', c: '#2c49d8' }],
  11: [{ t: 'Rate limiting', c: HUE }],
  12: [{ t: 'Invoice export', c: '#c62f2f' }],
  13: [{ t: 'Empty states', c: '#0a6e45' }],
  14: [{ t: 'Onboarding flow', c: '#c62f2f' }, { t: 'Client call', c: '#2c49d8' }],
  16: [{ t: 'Staging env', c: '#8a5208' }],
  19: [{ t: 'Release 2.4', c: HUE }],
  23: [{ t: 'Holiday freeze', c: '#5b6271' }],
}

export function WorkSpacePreview({ view = 'board', onViewChange, interactive }: PreviewProps) {
  const [tasks, setTasks] = useState(initialTasks)
  const [draft, setDraft] = useState('')
  const t = interactive ? 0 : -1

  const addTask = (e: FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    setTasks((ts) => [{ id: Date.now(), title: draft.trim(), col: 'todo', who: 'Amira Hassan', due: 'Dec 20', prio: 'Medium', label: 'New' }, ...ts])
    setDraft('')
  }
  const toggleDone = (id: number) => setTasks((ts) => ts.map((x) => (x.id === id ? { ...x, col: x.col === 'done' ? 'doing' : 'done' } : x)))
  const done = tasks.filter((x) => x.col === 'done').length

  return (
    <AppShell brand="WorkSpace" hue={HUE} views={workspaceViews} active={view} onNav={onViewChange} interactive={interactive} user="AH" search="Search tasks, files…" extraNav={[{ label: 'Files', icon: 'paperclip' }, { label: 'Team', icon: 'users' }]}>
      {view === 'board' && (
        <div className="flex h-full flex-col">
          <PageTitle
            title="Client Portal v2"
            sub={`Sprint 15 · ${done}/${tasks.length} tasks complete · ends Dec 19`}
            actions={
              <div className="flex -space-x-1.5">
                {Object.entries(people).map(([n, c]) => <span key={n} className="rounded-full ring-2 ring-[#ffffff]"><Avatar name={n} color={c} /></span>)}
              </div>
            }
          />
          <div className="grid min-h-0 flex-1 grid-cols-4 gap-3">
            {cols.map((c) => (
              <div key={c.id} className="flex min-h-0 flex-col rounded-xl border border-fg/[0.08] bg-fg/[0.015] p-2.5">
                <div className="mb-2.5 flex items-center gap-2 px-1">
                  <span className="text-[12px] font-medium text-fg/82">{c.label}</span>
                  <span className="rounded bg-fg/[0.06] px-1.5 font-mono text-[10.5px] text-fg/66">{tasks.filter((x) => x.col === c.id).length}</span>
                </div>
                {c.id === 'todo' && (
                  <form onSubmit={addTask} className="mb-2">
                    <label className="flex items-center gap-2 rounded-lg border border-dashed border-fg/10 px-2.5 py-2 text-fg/64 focus-within:border-[color:var(--hue)]">
                      <Icon name="plus" size={13} />
                      <span className="sr-only">New task title</span>
                      <input
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        tabIndex={t}
                        placeholder="Add a task and press Enter"
                        className="w-full bg-transparent text-[12px] text-fg placeholder:text-fg/62 focus:outline-none"
                      />
                    </label>
                  </form>
                )}
                <div className="flex flex-col gap-2">
                  {tasks
                    .filter((x) => x.col === c.id)
                    .map((x) => (
                      <article key={x.id} className="rounded-lg border border-fg/[0.1] bg-[#ffffff] p-3">
                        <div className="flex items-center gap-1.5">
                          <span className="rounded bg-fg/[0.06] px-1.5 py-0.5 text-[10px] text-fg/62">{x.label}</span>
                          <span className={cn('rounded px-1.5 py-0.5 text-[10px] font-medium', prioTone[x.prio])}>{x.prio}</span>
                        </div>
                        <div className="mt-2 flex items-start gap-2">
                          <button
                            type="button"
                            tabIndex={t}
                            onClick={() => toggleDone(x.id)}
                            aria-label={x.col === 'done' ? `Mark ${x.title} as not done` : `Mark ${x.title} as done`}
                            className={cn('mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border transition', x.col === 'done' ? 'border-transparent bg-[#0d8050] text-white' : 'border-fg/25 hover:border-fg/60')}
                          >
                            {x.col === 'done' && <Icon name="check" size={10} strokeWidth={3} />}
                          </button>
                          <p className={cn('text-[12.5px] leading-snug', x.col === 'done' ? 'text-fg/66 line-through' : 'text-fg/90')}>{x.title}</p>
                        </div>
                        {x.sub && (
                          <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-fg/[0.06]">
                            <div className="h-full rounded-full" style={{ width: `${(x.sub[0] / x.sub[1]) * 100}%`, background: HUE }} />
                          </div>
                        )}
                        <div className="mt-3 flex items-center gap-2.5 text-fg/62">
                          <Avatar name={x.who} color={people[x.who]} />
                          <span className="flex items-center gap-1 text-[10.5px]"><Icon name="clock" size={11} />{x.due}</span>
                          {x.comments && <span className="flex items-center gap-1 text-[10.5px]"><Icon name="mail" size={11} />{x.comments}</span>}
                          {x.files && <span className="flex items-center gap-1 text-[10.5px]"><Icon name="paperclip" size={11} />{x.files}</span>}
                        </div>
                      </article>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'calendar' && (
        <div className="flex h-full flex-col">
          <PageTitle title="December 2026" sub="Deadlines across all projects" actions={<Btn hue={HUE} interactive={interactive}><Icon name="plus" size={13} /> Event</Btn>} />
          <div className="grid grid-cols-7 border-b border-fg/[0.09] pb-2 text-[11px] uppercase tracking-wide text-fg/62">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <span key={d} className="px-2">{d}</span>)}
          </div>
          <div className="grid flex-1 grid-cols-7 grid-rows-5">
            {Array.from({ length: 35 }, (_, i) => {
              // December 2026 starts on a Tuesday → cell index i maps directly to the date.
              const d = i >= 1 && i <= 31 ? i : null
              const today = d === 9
              return (
                <div key={i} className={cn('border-b border-r border-fg/[0.07] p-1.5', i % 7 === 0 && 'border-l')}>
                  {d && (
                    <>
                      <span className={cn('inline-grid size-6 place-items-center rounded-full text-[11.5px]', today ? 'font-semibold text-white' : 'text-fg/62')} style={today ? { background: HUE } : undefined}>
                        {d}
                      </span>
                      <div className="mt-1 flex flex-col gap-1">
                        {deadlines[d]?.map((e) => (
                          <span key={e.t} className="truncate rounded px-1.5 py-0.5 text-[10.5px]" style={{ background: `${e.c}22`, color: `color-mix(in oklab, ${e.c} 72%, black)` }}>{e.t}</span>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {view === 'overview' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="Projects overview" sub="4 active projects · 12 team members" />
          <div className="grid grid-cols-4 gap-3">
            <Kpi label="On-time completion" value="91%" delta={5} />
            <Kpi label="Avg. cycle time" value="2.8 days" delta={-12} />
            <Kpi label="Tasks closed (week)" value="64" delta={18} />
            <Kpi label="Overdue" value="3" delta={-40} />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-3 gap-3">
            <Panel title="Active projects" className="col-span-2">
              <ul className="flex flex-col">
                {[
                  ['Client Portal v2', 68, 'Dec 19', '#c2410c'],
                  ['Mobile app redesign', 42, 'Jan 30', '#2c49d8'],
                  ['Data warehouse migration', 85, 'Dec 22', '#0a6e45'],
                  ['Marketing site refresh', 23, 'Feb 14', '#8a5208'],
                ].map(([n, p, d, c]) => (
                  <li key={n as string} className="flex items-center gap-4 border-t border-fg/[0.08] py-3.5 first:border-0">
                    <div className="relative">
                      <Ring value={(p as number) / 100} color={c as string} size={40} thickness={5} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[13px] text-fg/90">{n}</p>
                      <p className="text-[11px] text-fg/64">Due {d}</p>
                    </div>
                    <span className="text-[13px] font-medium tabular-nums">{p}%</span>
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel title="Workload this week">
              {Object.entries(people).map(([n, c], i) => (
                <div key={n} className="mb-3.5 flex items-center gap-2.5">
                  <Avatar name={n} color={c} />
                  <div className="flex-1">
                    <div className="flex justify-between text-[12px]"><span className="text-fg/82">{n}</span><span className="tabular-nums text-fg/60">{[32, 38, 27, 41][i]}h</span></div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-fg/[0.06]"><div className="h-full rounded-full" style={{ width: `${([32, 38, 27, 41][i] / 45) * 100}%`, background: [32, 38, 27, 41][i] > 40 ? '#c62f2f' : HUE }} /></div>
                  </div>
                </div>
              ))}
              <div className="mt-4 h-[80px]"><BarChart data={[9, 14, 12, 16, 13, 4, 2]} color={HUE} height={80} highlight={3} /></div>
              <p className="mt-1 font-mono text-[10px] text-fg/62">Tasks completed · Mon–Sun</p>
            </Panel>
          </div>
        </div>
      )}
    </AppShell>
  )
}
