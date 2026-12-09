import { useEffect, useState } from 'react'
import { AreaChart, Ring } from '@/components/charts/Charts'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Kpi, PageTitle, Panel, Status, type PreviewProps, type View } from './kit'

const HUE = '#f5b84b'

export const factoryViews: View[] = [
  { id: 'floor', label: 'Shop floor', icon: 'factory' },
  { id: 'schedule', label: 'Production plan', icon: 'calendar' },
  { id: 'quality', label: 'Quality control', icon: 'target' },
]

type MState = 'running' | 'idle' | 'down'
type Machine = { id: string; name: string; line: string; state: MState; oee: number; output: number; target: number; temp: number; order: string }

const initialMachines: Machine[] = [
  { id: 'F-01', name: 'Filler A', line: 'Line 1', state: 'running', oee: 0.87, output: 11240, target: 12000, temp: 4.1, order: 'MO-3312' },
  { id: 'C-02', name: 'Capper A', line: 'Line 1', state: 'running', oee: 0.82, output: 11180, target: 12000, temp: 22.4, order: 'MO-3312' },
  { id: 'L-03', name: 'Labeller A', line: 'Line 1', state: 'idle', oee: 0.64, output: 9820, target: 12000, temp: 24.0, order: 'MO-3312' },
  { id: 'P-04', name: 'Palletiser', line: 'Line 1', state: 'running', oee: 0.91, output: 466, target: 500, temp: 23.1, order: 'MO-3312' },
  { id: 'F-05', name: 'Filler B', line: 'Line 2', state: 'down', oee: 0.41, output: 4100, target: 10000, temp: 4.6, order: 'MO-3315' },
  { id: 'C-06', name: 'Capper B', line: 'Line 2', state: 'idle', oee: 0.55, output: 4080, target: 10000, temp: 21.8, order: 'MO-3315' },
  { id: 'W-07', name: 'Washer', line: 'Line 2', state: 'running', oee: 0.89, output: 9400, target: 10000, temp: 61.2, order: 'MO-3315' },
  { id: 'S-08', name: 'Shrink wrapper', line: 'Line 2', state: 'running', oee: 0.84, output: 380, target: 420, temp: 140.5, order: 'MO-3315' },
]

const stateMeta: Record<MState, { label: string; tone: 'green' | 'amber' | 'red'; color: string; icon: 'play' | 'clock' | 'alert' }> = {
  running: { label: 'Running', tone: 'green', color: '#3ecf8e', icon: 'play' },
  idle: { label: 'Idle', tone: 'amber', color: '#f5b84b', icon: 'clock' },
  down: { label: 'Down', tone: 'red', color: '#f16d6d', icon: 'alert' },
}

const schedule = [
  { line: 'Line 1', jobs: [{ id: 'MO-3312', product: 'Sparkling water 0.5L', start: 0, len: 5, tone: HUE }, { id: 'MO-3318', product: 'Still water 1.5L', start: 5.5, len: 4, tone: '#7090ff' }] },
  { line: 'Line 2', jobs: [{ id: 'MO-3315', product: 'Lemon soda 0.33L', start: 0.5, len: 6, tone: '#3ecf8e' }, { id: 'CIP', product: 'Clean-in-place', start: 6.8, len: 1.2, tone: '#6c727d' }, { id: 'MO-3320', product: 'Iced tea 0.5L', start: 8.2, len: 3.5, tone: '#a78bff' }] },
  { line: 'Line 3', jobs: [{ id: 'MO-3310', product: 'Tonic water 0.2L', start: 0, len: 3, tone: '#38c6e8' }, { id: 'CO', product: 'Changeover', start: 3, len: 0.8, tone: '#6c727d' }, { id: 'MO-3317', product: 'Cola 0.33L', start: 4, len: 7, tone: '#f16d6d' }] },
  { line: 'Line 4', jobs: [{ id: 'MAINT', product: 'Planned maintenance', start: 0, len: 2.5, tone: '#6c727d' }, { id: 'MO-3319', product: 'Orange juice 1L', start: 3, len: 6, tone: HUE }] },
]
const hours = ['06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17']

const fillVolume = [500.4, 500.8, 499.6, 500.2, 501.1, 500.6, 499.8, 500.3, 501.6, 500.9, 500.1, 499.7, 500.5, 501.2, 500.4]

export function FactoryOSPreview({ view = 'floor', onViewChange, interactive }: PreviewProps) {
  const [machines, setMachines] = useState(initialMachines)
  const [tick, setTick] = useState(0)
  const [checks, setChecks] = useState([true, true, false, false])

  // Simulated telemetry: only runs in the interactive demo.
  useEffect(() => {
    if (!interactive || view !== 'floor') return
    const t = setInterval(() => {
      setTick((n) => n + 1)
      setMachines((ms) =>
        ms.map((m) => {
          if (m.state !== 'running') return m
          const step = m.target > 1000 ? 40 + Math.round(Math.random() * 30) : 2
          return { ...m, output: Math.min(m.target, m.output + step), oee: Math.min(0.97, Math.max(0.6, m.oee + (Math.random() - 0.45) * 0.01)) }
        }),
      )
    }, 1600)
    return () => clearInterval(t)
  }, [interactive, view])

  const toggleState = (id: string) => {
    if (!interactive) return
    const order: MState[] = ['running', 'idle', 'down']
    setMachines((ms) => ms.map((m) => (m.id === id ? { ...m, state: order[(order.indexOf(m.state) + 1) % 3] } : m)))
  }

  const running = machines.filter((m) => m.state === 'running').length
  const avgOee = machines.reduce((s, m) => s + m.oee, 0) / machines.length

  return (
    <AppShell brand="FactoryOS" hue={HUE} views={factoryViews} active={view} onNav={onViewChange} interactive={interactive} user="LS" search="Search orders, machines…" extraNav={[{ label: 'Materials', icon: 'box' }, { label: 'Analytics', icon: 'chart' }]}>
      {view === 'floor' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle
            title="Shop floor · Plant Brescia"
            sub="Shift B · 14:00 – 22:00 · live telemetry"
            actions={
              <span className="flex items-center gap-2 rounded-lg border border-white/[0.07] px-3 py-1.5 text-[11.5px] text-white/60">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#3ecf8e] opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#3ecf8e]" />
                </span>
                Live · updated {tick === 0 ? 'just now' : `${tick * 1.6 < 60 ? (tick * 1.6).toFixed(0) + 's' : '1m+'} ago`}
              </span>
            }
          />
          <div className="grid grid-cols-[1fr_1fr_1fr_1.2fr] gap-3">
            <Kpi label="Machines running" value={`${running} / ${machines.length}`} />
            <Kpi label="Units produced (shift)" value={machines.filter((m) => m.target > 1000 && m.name.startsWith('Filler')).reduce((s, m) => s + m.output, 0).toLocaleString('en-US')} delta={3.1} />
            <Kpi label="Scrap rate" value="1.8%" delta={-0.4} />
            <Panel className="flex items-center gap-4">
              <div className="relative">
                <Ring value={avgOee} color={HUE} size={64} thickness={8} />
                <span className="absolute inset-0 grid place-items-center text-[13px] font-semibold tabular-nums">{Math.round(avgOee * 100)}%</span>
              </div>
              <div>
                <p className="text-[11.5px] text-white/60">Plant OEE</p>
                <p className="mt-0.5 text-[11px] text-white/55">Target 85% · world-class</p>
              </div>
            </Panel>
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-4 gap-3">
            {machines.map((m) => {
              const meta = stateMeta[m.state]
              const pct = m.output / m.target
              return (
                <button
                  key={m.id}
                  type="button"
                  tabIndex={interactive ? 0 : -1}
                  onClick={() => toggleState(m.id)}
                  title={interactive ? 'Click to cycle machine state (simulation)' : undefined}
                  className={cn(
                    'flex flex-col rounded-xl border bg-white/[0.02] p-3.5 text-left transition',
                    m.state === 'down' ? 'border-[#f16d6d]/35' : 'border-white/[0.06]',
                    interactive && 'hover:border-white/15',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10.5px] text-white/58">{m.id} · {m.line}</span>
                    <span className="grid size-6 place-items-center rounded-md" style={{ background: `${meta.color}22`, color: meta.color }}>
                      <Icon name={meta.icon} size={12} />
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14px] font-medium text-white">{m.name}</p>
                  <div className="mt-1"><Status tone={meta.tone}>{meta.label}</Status></div>
                  <div className="mt-auto pt-3">
                    <div className="flex justify-between text-[11px] text-white/60">
                      <span>{m.order}</span>
                      <span className="tabular-nums text-white/75">{Math.round(pct * 100)}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="h-full rounded-full transition-[width] duration-700" style={{ width: `${pct * 100}%`, background: meta.color }} />
                    </div>
                    <div className="mt-2 flex justify-between font-mono text-[10.5px] text-white/55">
                      <span>OEE {Math.round(m.oee * 100)}%</span>
                      <span>{m.temp}°C</span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {view === 'schedule' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Production plan" sub="Tuesday · 4 lines · capacity 92% allocated" />
          <Panel className="flex-1">
            <div className="relative grid grid-cols-[90px_1fr]">
              <div className="pointer-events-none absolute bottom-0 top-6 z-10 w-px bg-[#f16d6d]" style={{ left: `calc(90px + (100% - 90px) * ${8.5 / 12})` }}>
                <span className="absolute -top-1 -translate-x-1/2 rounded bg-[#f16d6d] px-1 font-mono text-[9px] text-black">now</span>
              </div>
              <div />
              <div className="grid grid-cols-12 border-b border-white/[0.06] pb-2 font-mono text-[10.5px] text-white/55">
                {hours.map((h) => <span key={h}>{h}:00</span>)}
              </div>
              {schedule.map((row) => (
                <div key={row.line} className="contents">
                  <div className="flex items-center border-b border-white/[0.04] py-5 text-[12px] text-white/70">{row.line}</div>
                  <div className="relative border-b border-white/[0.04]">
                    {row.jobs.map((j) => (
                      <div
                        key={j.id}
                        className="absolute top-1/2 flex h-11 -translate-y-1/2 flex-col justify-center overflow-hidden rounded-lg border px-2.5"
                        style={{ left: `${(j.start / 12) * 100}%`, width: `${(j.len / 12) * 100 - 0.5}%`, background: `${j.tone}1f`, borderColor: `${j.tone}55` }}
                      >
                        <span className="truncate font-mono text-[10px]" style={{ color: j.tone }}>{j.id}</span>
                        <span className="truncate text-[11.5px] text-white/85">{j.product}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                ['Raw material — PET preforms', '82%', 'Sufficient for 2.4 days', '#3ecf8e'],
                ['Raw material — Lemon concentrate', '18%', 'Shortage forecast: Thu 06:00', '#f16d6d'],
                ['Packaging — Shrink film', '46%', 'Reorder suggested', '#f5b84b'],
              ].map(([n, v, s, c]) => (
                <div key={n} className="rounded-lg bg-white/[0.025] p-3">
                  <div className="flex justify-between text-[12px]">
                    <span className="text-white/80">{n}</span>
                    <span className="tabular-nums" style={{ color: c }}>{v}</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-white/[0.06]">
                    <div className="h-full rounded-full" style={{ width: v, background: c }} />
                  </div>
                  <p className="mt-1.5 text-[11px] text-white/58">{s}</p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      )}

      {view === 'quality' && (
        <div className="grid h-full grid-cols-3 gap-4">
          <div className="col-span-2 flex flex-col gap-4">
            <PageTitle title="Quality control" sub="MO-3312 · Sparkling water 0.5L · Filler A" />
            <Panel title="Fill volume — SPC chart (ml)" action={<Status tone="amber">1 point near UCL</Status>}>
              <div className="relative">
                <AreaChart data={fillVolume} color={HUE} height={220} width={700} grid={false} />
                <div className="pointer-events-none absolute inset-x-0 top-[8%] border-t border-dashed border-[#f16d6d]/60">
                  <span className="absolute right-0 -top-4 font-mono text-[10px] text-[#f16d6d]">UCL 501.8</span>
                </div>
                <div className="pointer-events-none absolute inset-x-0 top-[50%] border-t border-white/15">
                  <span className="absolute right-0 -top-4 font-mono text-[10px] text-white/58">Target 500.0</span>
                </div>
                <div className="pointer-events-none absolute inset-x-0 top-[90%] border-t border-dashed border-[#f16d6d]/60">
                  <span className="absolute right-0 -top-4 font-mono text-[10px] text-[#f16d6d]">LCL 498.2</span>
                </div>
              </div>
            </Panel>
            <div className="grid grid-cols-3 gap-3">
              <Kpi label="First-pass yield" value="98.2%" delta={0.6} />
              <Kpi label="Cpk (fill volume)" value="1.42" />
              <Kpi label="Defects / 10k units" value="18" delta={-12} />
            </div>
          </div>
          <Panel title="Hourly checklist · 15:00" className="h-full">
            <ul className="flex flex-col gap-2">
              {['Cap torque within 1.2–1.8 Nm', 'Label alignment ±1mm', 'CO₂ content 6.0–6.5 g/L', 'Seal integrity — 5 samples'].map((c, i) => (
                <li key={c}>
                  <label className={cn('flex items-center gap-3 rounded-lg border border-white/[0.06] p-3 text-[12.5px]', interactive && 'cursor-pointer hover:bg-white/[0.03]')}>
                    <input
                      type="checkbox"
                      checked={checks[i]}
                      tabIndex={interactive ? 0 : -1}
                      onChange={() => setChecks((cs) => cs.map((v, j) => (j === i ? !v : v)))}
                      className="size-4 accent-[#f5b84b]"
                    />
                    <span className={checks[i] ? 'text-white/50 line-through' : 'text-white/85'}>{c}</span>
                  </label>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[11.5px] text-white/60">{checks.filter(Boolean).length} of {checks.length} checks complete</p>
            <div className="mt-6 rounded-lg border border-[#f16d6d]/25 bg-[#f16d6d]/[0.06] p-3">
              <p className="flex items-center gap-2 text-[12px] font-medium text-[#f58b8b]"><Icon name="alert" size={13} /> Deviation flagged</p>
              <p className="mt-1 text-[11.5px] text-white/55">Filler B stopped at 13:42 — nozzle 7 pressure drop. Maintenance ticket MT-882 opened.</p>
            </div>
          </Panel>
        </div>
      )}
    </AppShell>
  )
}
