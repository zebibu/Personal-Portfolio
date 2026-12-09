import { useEffect, useState } from 'react'
import { AreaChart, BarChart, Donut } from '@/components/charts/Charts'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Kpi, PageTitle, Panel, Status, type PreviewProps, type View } from './kit'

const HUE = '#38c6e8'

export const logitrackViews: View[] = [
  { id: 'fleet', label: 'Live fleet', icon: 'truck' },
  { id: 'warehouse', label: 'Warehouse', icon: 'box' },
  { id: 'shipments', label: 'Shipments', icon: 'layers' },
]

// Stylised map of northern Italy (not to scale). Coordinates in a 620×420 space.
const cities = {
  Turin: [70, 250],
  Milan: [200, 170],
  Bergamo: [270, 130],
  Brescia: [330, 150],
  Verona: [430, 165],
  Bologna: [420, 320],
  Genoa: [150, 340],
  Venice: [540, 150],
} as const
type City = keyof typeof cities

type Route = { id: string; driver: string; from: City; via?: City; to: City; status: 'On time' | 'Delayed' | 'Delivered'; eta: string; load: string; speed: number }

const routes: Route[] = [
  { id: 'SHP-7731', driver: 'G. Ferraro', from: 'Brescia', via: 'Milan', to: 'Turin', status: 'On time', eta: '15:40', load: '18 pallets · electronics', speed: 0.011 },
  { id: 'SHP-7728', driver: 'M. Colombo', from: 'Brescia', to: 'Venice', via: 'Verona', status: 'Delayed', eta: '16:25 (+35m)', load: '12 pallets · food & bev.', speed: 0.007 },
  { id: 'SHP-7735', driver: 'S. Ricci', from: 'Milan', to: 'Bologna', status: 'On time', eta: '17:05', load: '22 pallets · retail', speed: 0.009 },
  { id: 'SHP-7740', driver: 'A. Greco', from: 'Bergamo', to: 'Genoa', via: 'Milan', status: 'On time', eta: '18:10', load: '9 pallets · machinery', speed: 0.008 },
]

function pathPoints(r: Route) {
  return [r.from, r.via, r.to].filter(Boolean).map((c) => cities[c as City]) as unknown as [number, number][]
}
function pointAt(pts: [number, number][], t: number): [number, number] {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]))
  const total = segs.reduce((a, b) => a + b, 0)
  let d = t * total
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i]) {
      const k = d / segs[i]
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]
    }
    d -= segs[i]
  }
  return pts[pts.length - 1]
}

const statusTone = { 'On time': 'green', Delayed: 'amber', Delivered: 'blue' } as const

export function LogiTrackPreview({ view = 'fleet', onViewChange, interactive }: PreviewProps) {
  const [progress, setProgress] = useState([0.42, 0.58, 0.25, 0.33])
  const [selected, setSelected] = useState(0)

  // Simulated GPS feed (interactive demo only).
  useEffect(() => {
    if (!interactive || view !== 'fleet') return
    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      const dt = Math.min(64, now - last) / 1000
      last = now
      setProgress((ps) => ps.map((p, i) => (p + routes[i].speed * dt * 2.2) % 1))
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [interactive, view])

  const r = routes[selected]
  const t = interactive ? 0 : -1

  return (
    <AppShell brand="LogiTrack" hue={HUE} views={logitrackViews} active={view} onNav={onViewChange} interactive={interactive} user="DP" search="Track shipment ID…" extraNav={[{ label: 'Orders', icon: 'cart' }, { label: 'Analytics', icon: 'chart' }]}>
      {view === 'fleet' && (
        <div className="grid h-full grid-cols-[1fr_300px] gap-4">
          <div className="flex min-h-0 flex-col gap-3">
            <div className="grid grid-cols-4 gap-3">
              <Kpi label="Vehicles on road" value="24" />
              <Kpi label="On-time rate (today)" value="96.1%" delta={1.4} />
              <Kpi label="Deliveries today" value="182" delta={6} />
              <Kpi label="Exceptions" value="3" />
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-white/[0.06] bg-[#0a1216]">
              <svg viewBox="0 0 620 420" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Live fleet map (simulated)">
                <defs>
                  <pattern id="lt-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M20 0H0V20" fill="none" stroke="rgba(56,198,232,0.06)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="620" height="420" fill="url(#lt-grid)" />
                {/* stylised terrain: Alps + sea */}
                <path d="M0 0h620v70c-60 20-110 0-170 18s-120 10-180-4S120 60 60 90 0 110 0 110Z" fill="rgba(255,255,255,0.025)" />
                <path d="M0 380c60-20 110-5 170-40s80 10 120 40 0 40 0 40H0Z" fill="rgba(56,198,232,0.06)" />
                <path d="M560 200c20 60 40 120 60 160v60h-80c10-60 0-140 20-220Z" fill="rgba(56,198,232,0.06)" />
                {/* highways */}
                {[
                  ['Turin', 'Milan'], ['Milan', 'Bergamo'], ['Bergamo', 'Brescia'], ['Brescia', 'Verona'], ['Verona', 'Venice'], ['Milan', 'Bologna'], ['Verona', 'Bologna'], ['Milan', 'Genoa'], ['Turin', 'Genoa'],
                ].map(([a, b]) => (
                  <line key={a + b} x1={cities[a as City][0]} y1={cities[a as City][1]} x2={cities[b as City][0]} y2={cities[b as City][1]} stroke="rgba(255,255,255,0.09)" strokeWidth="2" />
                ))}
                {routes.map((rt, i) => {
                  const pts = pathPoints(rt)
                  const active = i === selected
                  return (
                    <polyline
                      key={rt.id}
                      points={pts.map((p) => p.join(',')).join(' ')}
                      fill="none"
                      stroke={rt.status === 'Delayed' ? '#f5b84b' : HUE}
                      strokeWidth={active ? 3 : 1.5}
                      strokeOpacity={active ? 0.9 : 0.35}
                      strokeDasharray={active ? undefined : '4 5'}
                    />
                  )
                })}
                {Object.entries(cities).map(([n, [x, y]]) => (
                  <g key={n}>
                    <circle cx={x} cy={y} r="3.5" fill="#0a1216" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
                    <text x={x + 8} y={y - 7} fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="Geist Variable, sans-serif">{n}</text>
                  </g>
                ))}
                {routes.map((rt, i) => {
                  const [x, y] = pointAt(pathPoints(rt), progress[i])
                  const c = rt.status === 'Delayed' ? '#f5b84b' : HUE
                  return (
                    <g key={rt.id} transform={`translate(${x} ${y})`} onClick={() => interactive && setSelected(i)} style={{ cursor: interactive ? 'pointer' : 'default' }}>
                      <circle r={i === selected ? 14 : 10} fill={c} opacity="0.18" />
                      <circle r="6" fill={c} stroke="#0a1216" strokeWidth="2" />
                    </g>
                  )
                })}
              </svg>
              <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5 text-[11px] text-white/60 backdrop-blur">
                <span className="size-1.5 rounded-full bg-[#3ecf8e]" /> Simulated GPS feed
              </div>
            </div>
          </div>
          <div className="flex min-h-0 flex-col gap-3">
            <Panel title="Active shipments">
              <ul className="flex flex-col gap-1.5">
                {routes.map((rt, i) => (
                  <li key={rt.id}>
                    <button
                      type="button"
                      tabIndex={t}
                      onClick={() => setSelected(i)}
                      className={cn('w-full rounded-lg px-3 py-2.5 text-left transition', i === selected ? 'bg-white/[0.07]' : 'hover:bg-white/[0.03]')}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11.5px] text-white/80">{rt.id}</span>
                        <Status tone={statusTone[rt.status]}>{rt.status}</Status>
                      </div>
                      <p className="mt-1 text-[11.5px] text-white/60">{rt.from} → {rt.to}</p>
                    </button>
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel title={r.id} className="flex-1">
              <p className="text-[12px] text-white/50">{r.load}</p>
              <div className="mt-3 h-1.5 rounded-full bg-white/[0.06]"><div className="h-full rounded-full" style={{ width: `${progress[selected] * 100}%`, background: HUE }} /></div>
              <p className="mt-1.5 flex justify-between text-[11px] text-white/58"><span>{Math.round(progress[selected] * 100)}% of route</span><span>ETA {r.eta}</span></p>
              <ol className="mt-4 flex flex-col gap-3 text-[12px]">
                {[
                  ['Picked & packed', `${r.from} DC · 07:12`, true],
                  ['Departed', `${r.from} · 08:05`, true],
                  [r.via ? `Passing ${r.via}` : 'In transit', 'A4 motorway', progress[selected] > 0.4],
                  ['Out for delivery', `${r.to}`, progress[selected] > 0.85],
                ].map(([l, s, ok]) => (
                  <li key={l as string} className="flex gap-3">
                    <span className={cn('mt-0.5 grid size-4 shrink-0 place-items-center rounded-full', ok ? 'text-black' : 'border border-white/20')} style={ok ? { background: HUE } : undefined}>
                      {ok && <Icon name="check" size={10} strokeWidth={3} />}
                    </span>
                    <div>
                      <p className={ok ? 'text-white/90' : 'text-white/60'}>{l}</p>
                      <p className="text-[11px] text-white/55">{s}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-[11px] text-white/58">Driver · {r.driver}</p>
            </Panel>
          </div>
        </div>
      )}

      {view === 'warehouse' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="Brescia distribution centre" sub="12,400 m² · 3 shifts · 4,820 bin locations" />
          <div className="grid grid-cols-4 gap-3">
            <Kpi label="Capacity used" value="78%" />
            <Kpi label="Orders to pick" value="214" />
            <Kpi label="Pick accuracy" value="99.6%" delta={0.2} />
            <Kpi label="Dock-to-stock" value="3.2h" delta={-8} />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-3 gap-3">
            <Panel title="Throughput (units / hour)" className="col-span-2">
              <AreaChart data={[820, 960, 1140, 1280, 1210, 1340, 1420, 1380, 1290, 1460, 1510, 1440]} color={HUE} height={200} width={640} labels={['06', '08', '10', '12', '14', '16', '18']} />
            </Panel>
            <Panel title="Zone utilisation">
              <div className="flex justify-center">
                <Donut size={130} segments={[{ value: 42, color: HUE }, { value: 26, color: '#7090ff' }, { value: 18, color: '#a78bff' }, { value: 14, color: 'rgba(255,255,255,0.12)' }]}>
                  <div><p className="text-[18px] font-semibold">78%</p><p className="text-[10px] text-white/58">used</p></div>
                </Donut>
              </div>
              <ul className="mt-4 space-y-2 text-[12px]">
                {[['Ambient', '42%', HUE], ['Chilled', '26%', '#7090ff'], ['Bulk', '18%', '#a78bff'], ['Free', '14%', 'rgba(255,255,255,0.3)']].map(([l, v, c]) => (
                  <li key={l} className="flex items-center gap-2"><span className="size-2 rounded-full" style={{ background: c }} /><span className="text-white/60">{l}</span><span className="ml-auto tabular-nums">{v}</span></li>
                ))}
              </ul>
            </Panel>
          </div>
          <Panel title="Dock schedule">
            <div className="grid grid-cols-6 gap-2">
              {['D1 · Inbound', 'D2 · Inbound', 'D3 · Outbound', 'D4 · Outbound', 'D5 · Outbound', 'D6 · Returns'].map((d, i) => (
                <div key={d} className="rounded-lg bg-white/[0.025] p-2.5">
                  <p className="text-[11px] text-white/60">{d}</p>
                  <p className="mt-1 text-[12px] text-white/85">{['Unloading', 'Free', 'Loading', 'Loading', 'Free', 'Unloading'][i]}</p>
                  <div className="mt-2 h-[28px]"><BarChart data={[3, 5, 4, 6, 5, 2].map((v) => v + i)} color={HUE} height={28} /></div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      )}

      {view === 'shipments' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Shipments" sub="Exceptions pinned first" />
          <div className="overflow-hidden rounded-xl border border-white/[0.06]">
            <table className="w-full text-left text-[12.5px]">
              <thead className="bg-white/[0.025] text-[11px] uppercase tracking-wide text-white/58">
                <tr>{['Shipment', 'Route', 'Carrier', 'Load', 'ETA', 'Status'].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h}</th>)}</tr>
              </thead>
              <tbody>
                {[
                  ['SHP-7728', 'Brescia → Venice', 'Own fleet', '12 pallets', '16:25', 'Delayed'],
                  ['SHP-7712', 'Brescia → Rome', 'Partner — RapidoCargo', '6 pallets', 'Tomorrow', 'Delayed'],
                  ['SHP-7731', 'Brescia → Turin', 'Own fleet', '18 pallets', '15:40', 'On time'],
                  ['SHP-7735', 'Milan → Bologna', 'Own fleet', '22 pallets', '17:05', 'On time'],
                  ['SHP-7740', 'Bergamo → Genoa', 'Own fleet', '9 pallets', '18:10', 'On time'],
                  ['SHP-7705', 'Brescia → Trento', 'Partner — AlpTrans', '4 pallets', '11:20', 'Delivered'],
                  ['SHP-7701', 'Verona → Padua', 'Own fleet', '14 pallets', '09:45', 'Delivered'],
                  ['SHP-7698', 'Milan → Como', 'Own fleet', '7 pallets', '08:30', 'Delivered'],
                ].map(([id, route, carrier, load, eta, st]) => (
                  <tr key={id} className="border-t border-white/[0.05]">
                    <td className="px-4 py-3 font-mono text-[11.5px] text-white/70">{id}</td>
                    <td className="px-4 py-3 text-white/90">{route}</td>
                    <td className="px-4 py-3 text-white/55">{carrier}</td>
                    <td className="px-4 py-3 text-white/55">{load}</td>
                    <td className="px-4 py-3 tabular-nums">{eta}</td>
                    <td className="px-4 py-3"><Status tone={statusTone[st as keyof typeof statusTone]}>{st}</Status></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AppShell>
  )
}
