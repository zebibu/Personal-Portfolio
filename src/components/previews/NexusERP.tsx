import { useMemo, useState } from 'react'
import { AreaChart, BarChart, Donut, Sparkline } from '@/components/charts/Charts'
import { Icon } from '@/components/ui/Icon'
import { AppShell, Btn, Kpi, PageTitle, Panel, Seg, Status, eur, fmt, type PreviewProps, type View } from './kit'

const HUE = '#7090ff'

export const nexusViews: View[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'chart' },
  { id: 'inventory', label: 'Inventory', icon: 'box' },
  { id: 'purchasing', label: 'Purchase orders', icon: 'cart' },
]

const revenue = {
  '30D': [182, 196, 188, 205, 214, 209, 228, 236, 231, 248, 255, 262],
  '90D': [140, 152, 149, 160, 171, 168, 182, 190, 205, 214, 236, 262],
  '12M': [96, 104, 112, 118, 131, 140, 152, 166, 181, 205, 231, 262],
}
const prior = [170, 175, 180, 178, 186, 190, 194, 199, 204, 208, 213, 220]

const stock = [
  { sku: 'SKU-1042', name: 'Industrial bearing 6204-2RS', wh: 'Milan', qty: 1240, reorder: 400, value: 8680 },
  { sku: 'SKU-1188', name: 'Hydraulic hose 1/2" — 10m', wh: 'Brescia', qty: 86, reorder: 120, value: 4730 },
  { sku: 'SKU-2031', name: 'Stainless fastener kit M8', wh: 'Brescia', qty: 3420, reorder: 900, value: 5130 },
  { sku: 'SKU-2207', name: 'Pneumatic valve 5/2', wh: 'Verona', qty: 42, reorder: 60, value: 3990 },
  { sku: 'SKU-2390', name: 'Servo motor 750W', wh: 'Milan', qty: 18, reorder: 12, value: 10620 },
  { sku: 'SKU-3015', name: 'Conveyor belt module 600mm', wh: 'Verona', qty: 0, reorder: 10, value: 0 },
  { sku: 'SKU-3122', name: 'PLC I/O expansion card', wh: 'Milan', qty: 64, reorder: 30, value: 12160 },
  { sku: 'SKU-3348', name: 'Safety light curtain 900mm', wh: 'Brescia', qty: 9, reorder: 8, value: 6210 },
  { sku: 'SKU-4410', name: 'Linear guide rail 1m', wh: 'Verona', qty: 210, reorder: 80, value: 9450 },
]

const initialPOs = [
  { id: 'PO-24081', supplier: 'Lombardia Components S.r.l.', items: 12, total: 18420, eta: '12 Dec', status: 'Pending' },
  { id: 'PO-24080', supplier: 'Veneto Hydraulics', items: 4, total: 6240, eta: '15 Dec', status: 'Pending' },
  { id: 'PO-24077', supplier: 'Alpine Motion Systems', items: 2, total: 21240, eta: '10 Dec', status: 'Approved' },
  { id: 'PO-24071', supplier: 'Nordic Fasteners AB', items: 30, total: 4810, eta: '06 Dec', status: 'Received' },
  { id: 'PO-24068', supplier: 'Lombardia Components S.r.l.', items: 8, total: 9930, eta: '04 Dec', status: 'Partially received' },
  { id: 'PO-24062', supplier: 'Euro Automation GmbH', items: 5, total: 14200, eta: '02 Dec', status: 'Received' },
]

function stockStatus(qty: number, reorder: number) {
  if (qty === 0) return { tone: 'red' as const, label: 'Out of stock' }
  if (qty <= reorder) return { tone: 'amber' as const, label: 'Reorder' }
  return { tone: 'green' as const, label: 'In stock' }
}

export function NexusERPPreview({ view = 'dashboard', onViewChange, interactive }: PreviewProps) {
  const [range, setRange] = useState<keyof typeof revenue>('12M')
  const [wh, setWh] = useState('All')
  const [query, setQuery] = useState('')
  const [pos, setPos] = useState(initialPOs)

  const rows = useMemo(
    () =>
      stock.filter(
        (s) => (wh === 'All' || s.wh === wh) && (query === '' || `${s.sku} ${s.name}`.toLowerCase().includes(query.toLowerCase())),
      ),
    [wh, query],
  )

  return (
    <AppShell brand="NexusERP" hue={HUE} views={nexusViews} active={view} onNav={onViewChange} interactive={interactive} extraNav={[{ label: 'Suppliers', icon: 'truck' }, { label: 'Employees', icon: 'users' }, { label: 'Finance', icon: 'briefcase' }]}>
      {view === 'dashboard' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle
            title="Executive overview"
            sub="Lombard Industrial Supply · all warehouses"
            actions={<Seg options={['30D', '90D', '12M']} value={range} onChange={(v) => setRange(v as keyof typeof revenue)} interactive={interactive} />}
          />
          <div className="grid grid-cols-4 gap-3">
            <Kpi label="Revenue" value="€2.62M" delta={12.4} hue={HUE}>
              <Sparkline data={revenue[range]} color={HUE} />
            </Kpi>
            <Kpi label="Gross margin" value="34.8%" delta={2.1} hue="#3ecf8e">
              <Sparkline data={[30, 31, 31.5, 32, 31.8, 33, 33.4, 34, 34.8]} color="#3ecf8e" />
            </Kpi>
            <Kpi label="Open sales orders" value="148" delta={-3.2} hue="#f5b84b">
              <Sparkline data={[160, 158, 162, 155, 150, 152, 149, 148]} color="#f5b84b" />
            </Kpi>
            <Kpi label="Inventory value" value="€612K" delta={4.6} hue="#a78bff">
              <Sparkline data={[560, 572, 580, 575, 590, 598, 604, 612]} color="#a78bff" />
            </Kpi>
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-3 gap-3">
            <Panel title="Revenue vs. prior period" className="col-span-2" action={<span className="font-mono text-[10.5px] text-white/55">EUR thousands</span>}>
              <AreaChart
                data={revenue[range]}
                compare={prior}
                color={HUE}
                height={200}
                width={640}
                labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
              />
            </Panel>
            <Panel title="Sales by channel">
              <div className="flex items-center gap-5">
                <Donut
                  size={128}
                  segments={[
                    { value: 46, color: HUE },
                    { value: 28, color: '#a78bff' },
                    { value: 16, color: '#3ecf8e' },
                    { value: 10, color: '#f5b84b' },
                  ]}
                >
                  <div>
                    <p className="text-[17px] font-semibold">1,284</p>
                    <p className="text-[10px] text-white/58">orders</p>
                  </div>
                </Donut>
                <ul className="flex flex-col gap-2 text-[12px]">
                  {[
                    ['Direct B2B', '46%', HUE],
                    ['Distributors', '28%', '#a78bff'],
                    ['E-commerce', '16%', '#3ecf8e'],
                    ['Field sales', '10%', '#f5b84b'],
                  ].map(([l, v, c]) => (
                    <li key={l} className="flex items-center gap-2">
                      <span className="size-2 rounded-full" style={{ background: c }} />
                      <span className="text-white/60">{l}</span>
                      <span className="ml-auto pl-3 tabular-nums">{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 h-[70px]">
                <BarChart data={[42, 55, 48, 61, 70, 66, 78]} color={HUE} height={70} highlight={6} />
              </div>
              <p className="mt-1 font-mono text-[10px] text-white/55">Orders · last 7 days</p>
            </Panel>
          </div>
          <Panel title="Low-stock alerts" action={<span className="text-[11px]" style={{ color: HUE }}>View all →</span>}>
            <div className="grid grid-cols-3 gap-3">
              {stock
                .filter((s) => s.qty <= s.reorder)
                .slice(0, 3)
                .map((s) => {
                  const st = stockStatus(s.qty, s.reorder)
                  return (
                    <div key={s.sku} className="flex items-center justify-between rounded-lg bg-white/[0.025] px-3 py-2.5">
                      <div className="min-w-0">
                        <p className="truncate text-[12px] text-white/85">{s.name}</p>
                        <p className="font-mono text-[10.5px] text-white/55">{s.sku} · {s.wh}</p>
                      </div>
                      <Status tone={st.tone}>{s.qty} left</Status>
                    </div>
                  )
                })}
            </div>
          </Panel>
        </div>
      )}

      {view === 'inventory' && (
        <div className="flex h-full flex-col">
          <PageTitle
            title="Inventory"
            sub={`${rows.length} of ${stock.length} items · reorder points applied`}
            actions={
              <>
                <Btn ghost interactive={interactive}>
                  <Icon name="download" size={13} /> Export CSV
                </Btn>
                <Btn hue={HUE} interactive={interactive}>
                  <Icon name="plus" size={13} /> New item
                </Btn>
              </>
            }
          />
          <div className="mb-3 flex items-center gap-3">
            <label className="flex h-8 w-[260px] items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 text-white/58">
              <Icon name="search" size={13} />
              <span className="sr-only">Search inventory</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search SKU or name"
                tabIndex={interactive ? 0 : -1}
                className="w-full bg-transparent text-[12px] text-white placeholder:text-white/55 focus:outline-none"
              />
            </label>
            <Seg options={['All', 'Milan', 'Brescia', 'Verona']} value={wh} onChange={setWh} interactive={interactive} />
          </div>
          <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-white/[0.06]">
            <table className="w-full text-left text-[12.5px]">
              <thead className="bg-white/[0.025] text-[11px] uppercase tracking-wide text-white/58">
                <tr>
                  {['SKU', 'Item', 'Warehouse', 'On hand', 'Reorder pt.', 'Value', 'Status'].map((h) => (
                    <th key={h} className="px-4 py-2.5 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((s) => {
                  const st = stockStatus(s.qty, s.reorder)
                  return (
                    <tr key={s.sku} className="border-t border-white/[0.05] hover:bg-white/[0.02]">
                      <td className="px-4 py-2.5 font-mono text-[11.5px] text-white/50">{s.sku}</td>
                      <td className="px-4 py-2.5 text-white/90">{s.name}</td>
                      <td className="px-4 py-2.5 text-white/60">{s.wh}</td>
                      <td className="px-4 py-2.5 tabular-nums">{fmt(s.qty)}</td>
                      <td className="px-4 py-2.5 tabular-nums text-white/50">{fmt(s.reorder)}</td>
                      <td className="px-4 py-2.5 tabular-nums">{eur(s.value)}</td>
                      <td className="px-4 py-2.5"><Status tone={st.tone}>{st.label}</Status></td>
                    </tr>
                  )
                })}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-white/58">No items match your filters.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {view === 'purchasing' && (
        <div className="flex h-full flex-col">
          <PageTitle
            title="Purchase orders"
            sub="Approval required above €5,000 · role: Operations manager"
            actions={<Btn hue={HUE} interactive={interactive}><Icon name="plus" size={13} /> New PO</Btn>}
          />
          <div className="mb-4 grid grid-cols-4 gap-3">
            {[
              ['Awaiting approval', pos.filter((p) => p.status === 'Pending').length, '#f5b84b'],
              ['Approved', pos.filter((p) => p.status === 'Approved').length, HUE],
              ['In transit value', eur(pos.filter((p) => p.status !== 'Received').reduce((s, p) => s + p.total, 0)), '#a78bff'],
              ['Supplier on-time rate', '94.2%', '#3ecf8e'],
            ].map(([l, v, c]) => (
              <Panel key={l as string}>
                <p className="text-[11.5px] text-white/60">{l}</p>
                <p className="mt-1 text-[20px] font-semibold tabular-nums" style={{ color: c as string }}>{v}</p>
              </Panel>
            ))}
          </div>
          <div className="overflow-hidden rounded-xl border border-white/[0.06]">
            <table className="w-full text-left text-[12.5px]">
              <thead className="bg-white/[0.025] text-[11px] uppercase tracking-wide text-white/58">
                <tr>
                  {['PO', 'Supplier', 'Lines', 'Total', 'ETA', 'Status', ''].map((h) => (
                    <th key={h} className="px-4 py-2.5 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pos.map((p) => (
                  <tr key={p.id} className="border-t border-white/[0.05]">
                    <td className="px-4 py-3 font-mono text-[11.5px] text-white/60">{p.id}</td>
                    <td className="px-4 py-3 text-white/90">{p.supplier}</td>
                    <td className="px-4 py-3 tabular-nums text-white/60">{p.items}</td>
                    <td className="px-4 py-3 tabular-nums">{eur(p.total)}</td>
                    <td className="px-4 py-3 text-white/60">{p.eta}</td>
                    <td className="px-4 py-3">
                      <Status tone={p.status === 'Pending' ? 'amber' : p.status === 'Approved' ? 'blue' : p.status === 'Received' ? 'green' : 'violet'}>
                        {p.status}
                      </Status>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {p.status === 'Pending' ? (
                        <button
                          type="button"
                          tabIndex={interactive ? 0 : -1}
                          onClick={() => setPos((all) => all.map((x) => (x.id === p.id ? { ...x, status: 'Approved' } : x)))}
                          className="rounded-md px-2.5 py-1 text-[11.5px] font-medium text-black transition hover:brightness-110"
                          style={{ background: HUE }}
                        >
                          Approve
                        </button>
                      ) : (
                        <span className="text-[11px] text-white/50">—</span>
                      )}
                    </td>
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
