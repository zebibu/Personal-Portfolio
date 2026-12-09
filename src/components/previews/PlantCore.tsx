import { useState } from 'react'
import { AreaChart, Donut } from '@/components/charts/Charts'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Btn, Kpi, PageTitle, Panel, Seg, Status, etb, fmt, type PreviewProps, type View } from './kit'

const HUE = '#9f1239'

export const plantViews: View[] = [
  { id: 'plants', label: 'Plants overview', icon: 'factory' },
  { id: 'mrp', label: 'Material planning', icon: 'layers' },
  { id: 'maintenance', label: 'Maintenance', icon: 'wrench' },
  { id: 'costing', label: 'Product costing', icon: 'chart' },
]

const plants = [
  { id: 'adama', name: 'Adama · Steel & profiles', oee: 81, orders: 14, late: 1, energy: 42.6, output: [62, 64, 61, 66, 68, 67, 71, 73] },
  { id: 'hawassa', name: 'Hawassa · Packaging', oee: 76, orders: 22, late: 3, energy: 18.2, output: [40, 42, 45, 43, 44, 47, 46, 49] },
  { id: 'dukem', name: 'Dukem · Paints & coatings', oee: 87, orders: 9, late: 0, energy: 11.9, output: [28, 29, 31, 30, 32, 33, 34, 35] },
]

type Need = { code: string; name: string; unit: string; required: number; onHand: number; onOrder: number; supplier: string; lead: string; price: number }
const needs: Need[] = [
  { code: 'RM-1001', name: 'Hot-rolled steel coil 2 mm', unit: 't', required: 180, onHand: 96, onOrder: 40, supplier: 'East Africa Metals', lead: '21 days', price: 98000 },
  { code: 'RM-1014', name: 'Zinc ingot', unit: 't', required: 12, onHand: 14, onOrder: 0, supplier: 'Djibouti Trading', lead: '30 days', price: 310000 },
  { code: 'RM-2203', name: 'Kraft liner paper 150 gsm', unit: 't', required: 64, onHand: 22, onOrder: 20, supplier: 'Ethio Paper', lead: '10 days', price: 54000 },
  { code: 'RM-3110', name: 'Titanium dioxide pigment', unit: 'kg', required: 5400, onHand: 1800, onOrder: 0, supplier: 'ChemSource', lead: '35 days', price: 290 },
  { code: 'RM-3125', name: 'Alkyd resin', unit: 'kg', required: 7200, onHand: 8100, onOrder: 0, supplier: 'ChemSource', lead: '35 days', price: 210 },
]

type WO = { id: string; asset: string; plant: string; type: 'Breakdown' | 'Preventive' | 'Inspection'; issue: string; tech: string | null; state: 'open' | 'progress' | 'done'; downtime: string }
const initialWOs: WO[] = [
  { id: 'WO-5521', asset: 'Roll forming line 2', plant: 'Adama', type: 'Breakdown', issue: 'Hydraulic pressure drop on cutter', tech: null, state: 'open', downtime: '1 h 40 min' },
  { id: 'WO-5519', asset: 'Corrugator', plant: 'Hawassa', type: 'Preventive', issue: '500-hour bearing lubrication', tech: 'Biniam K.', state: 'progress', downtime: 'Planned 2 h' },
  { id: 'WO-5517', asset: 'Paint mixer M-3', plant: 'Dukem', type: 'Inspection', issue: 'Monthly motor vibration check', tech: null, state: 'open', downtime: 'None' },
  { id: 'WO-5512', asset: 'Compressor C-1', plant: 'Adama', type: 'Preventive', issue: 'Filter & oil change', tech: 'Ermias T.', state: 'done', downtime: '45 min' },
]
const techs = ['Biniam K.', 'Ermias T.', 'Sara D.']

const costProducts = {
  'Roofing sheet 0.4 mm': { price: 640, parts: [['Steel & zinc', 388], ['Labour', 46], ['Energy', 52], ['Overhead', 61]] },
  'Corrugated box 40×30': { price: 38, parts: [['Paper & glue', 21.5], ['Labour', 3.2], ['Energy', 2.4], ['Overhead', 4.1]] },
  'Wall paint 20 L': { price: 3900, parts: [['Pigment & resin', 2180], ['Packaging', 240], ['Labour', 190], ['Energy', 120], ['Overhead', 360]] },
} as const
type CostKey = keyof typeof costProducts
const partColors = ['#9f1239', '#2c49d8', '#b45309', '#5b6271', '#0a6e45']

export function PlantCorePreview({ view = 'plants', onViewChange, interactive }: PreviewProps) {
  const [plant, setPlant] = useState(plants[0].id)
  const [requisitions, setRequisitions] = useState<string[]>([])
  const [wos, setWos] = useState(initialWOs)
  const [product, setProduct] = useState<CostKey>('Roofing sheet 0.4 mm')
  const [announce, setAnnounce] = useState('')

  const shortage = (n: Need) => Math.max(0, n.required - n.onHand - n.onOrder)
  const requisition = (code: string) => {
    setRequisitions((r) => [...r, code])
    const n = needs.find((x) => x.code === code)
    if (n) setAnnounce(`Purchase requisition raised for ${fmt(shortage(n))} ${n.unit} of ${n.name}`)
  }
  const assign = (id: string, tech: string) => {
    setWos((all) => all.map((w) => (w.id === id ? { ...w, tech, state: 'progress' } : w)))
    setAnnounce(`${id} assigned to ${tech}`)
  }
  const close = (id: string) => {
    setWos((all) => all.map((w) => (w.id === id ? { ...w, state: 'done' } : w)))
    setAnnounce(`${id} closed`)
  }

  const p = plants.find((x) => x.id === plant)!
  const cp = costProducts[product]
  const cost = cp.parts.reduce((s, [, v]) => s + v, 0)
  const margin = Math.round(((cp.price - cost) / cp.price) * 100)
  const short = needs.filter((n) => shortage(n) > 0)

  return (
    <AppShell brand="PlantCore" hue={HUE} views={plantViews} active={view} onNav={onViewChange} interactive={interactive} user="HG" search="Search items, assets, orders…" extraNav={[{ label: 'Procurement', icon: 'cart' }, { label: 'Finance', icon: 'briefcase' }, { label: 'HR & shifts', icon: 'users' }]}>
      <p className="sr-only" aria-live="polite">{announce}</p>

      {view === 'plants' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="Group operations" sub="Abyssinia Industrial Group · 3 plants · demo data" actions={<Seg options={plants.map((x) => x.name.split(' ·')[0])} value={p.name.split(' ·')[0]} onChange={(v) => setPlant(plants.find((x) => x.name.startsWith(v))!.id)} interactive={interactive} />} />
          <div className="grid grid-cols-4 gap-3">
            <Kpi label="Group revenue (month)" value={etb(48600000)} delta={7} />
            <Kpi label="Open production orders" value={String(plants.reduce((s, x) => s + x.orders, 0))} />
            <Kpi label="Orders running late" value={String(plants.reduce((s, x) => s + x.late, 0))} />
            <Kpi label="Material shortages" value={String(short.length)} />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[1.3fr_1fr] gap-3">
            <Panel title={`${p.name} · output, tonnes per day`}>
              <AreaChart data={p.output} color={HUE} height={170} width={560} labels={['1 Dec', '3 Dec', '5 Dec', '8 Dec']} />
              <div className="mt-4 grid grid-cols-3 gap-2 text-[12px]">
                {[['OEE', `${p.oee}%`], ['Open orders', `${p.orders} (${p.late} late)`], ['Energy', `${p.energy} MWh/day`]].map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-fg/[0.04] px-3 py-2"><p className="text-[11px] text-fg/64">{k}</p><p className="font-semibold tabular-nums">{v}</p></div>
                ))}
              </div>
            </Panel>
            <Panel title="Plants at a glance">
              <ul>
                {plants.map((x) => (
                  <li key={x.id} className="border-t border-fg/[0.08] py-3 first:border-0">
                    <div className="flex items-center justify-between text-[12.5px]">
                      <span className="text-fg/90">{x.name}</span>
                      <Status tone={x.oee >= 85 ? 'green' : x.oee >= 78 ? 'blue' : 'amber'}>OEE {x.oee}%</Status>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-fg/[0.07]"><div className="h-full rounded-full" style={{ width: `${x.oee}%`, background: HUE }} /></div>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </div>
      )}

      {view === 'mrp' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Material requirements · next 30 days" sub="Calculated from the production plan and each product's bill of materials" />
          <div className="overflow-hidden rounded-xl border border-fg/[0.09]">
            <table className="w-full whitespace-nowrap text-left text-[12.5px]">
              <thead className="bg-fg/[0.03] text-[11px] uppercase tracking-wide text-fg/62">
                <tr>{['Material', 'Required', 'On hand', 'On order', 'Shortage', 'Value', 'Supplier · lead time', ''].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h || <span className="sr-only">Actions</span>}</th>)}</tr>
              </thead>
              <tbody>
                {needs.map((n) => {
                  const s = shortage(n)
                  return (
                    <tr key={n.code} className="border-t border-fg/[0.07]">
                      <td className="px-4 py-3"><p className="text-fg/90">{n.name}</p><p className="font-mono text-[11px] text-fg/62">{n.code}</p></td>
                      <td className="px-4 tabular-nums text-fg/82">{fmt(n.required)} {n.unit}</td>
                      <td className="px-4 tabular-nums text-fg/82">{fmt(n.onHand)}</td>
                      <td className="px-4 tabular-nums text-fg/82">{fmt(n.onOrder)}</td>
                      <td className={cn('px-4 font-medium tabular-nums', s > 0 ? 'text-[#a82727]' : 'text-[#0a6e45]')}>{s > 0 ? `${fmt(s)} ${n.unit}` : 'Covered'}</td>
                      <td className="px-4 tabular-nums text-fg/82">{s > 0 ? etb(s * n.price) : '—'}</td>
                      <td className="px-4 text-fg/78">{n.supplier} · {n.lead}</td>
                      <td className="px-4 text-right">
                        {s > 0 && (requisitions.includes(n.code) ? <Status tone="blue">Requisition sent</Status> : <Btn hue={HUE} interactive={interactive} onClick={() => requisition(n.code)}>Raise requisition</Btn>)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[11.5px] text-fg/64">Long lead-time imports such as pigment and steel coil are flagged first, because a late order stops the line.</p>
        </div>
      )}

      {view === 'maintenance' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Maintenance work orders" sub="Breakdowns from operators, preventive jobs generated from machine hours" />
          <div className="grid grid-cols-2 gap-3">
            {wos.map((w) => (
              <Panel key={w.id} className={cn(w.state === 'done' && 'bg-fg/[0.035]')}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] text-fg/62">{w.id} · {w.plant}</p>
                    <p className="text-[13px] font-medium text-fg/90">{w.asset}</p>
                    <p className="text-[12px] text-fg/72">{w.issue}</p>
                  </div>
                  <Status tone={w.type === 'Breakdown' ? 'red' : w.type === 'Preventive' ? 'blue' : 'gray'}>{w.type}</Status>
                </div>
                <div className="mt-3 flex items-center gap-2 text-[11.5px] text-fg/66">
                  <Icon name="clock" size={12} /> Downtime: {w.downtime}
                  <span className="ml-auto">{w.state === 'done' ? <Status tone="green">Closed</Status> : w.state === 'progress' ? <Status tone="amber">In progress · {w.tech}</Status> : <Status tone="gray">Unassigned</Status>}</span>
                </div>
                {w.state === 'open' && (
                  <div className="mt-3 flex items-center gap-1.5">
                    <span className="text-[11.5px] text-fg/66">Assign:</span>
                    {techs.map((t) => <Btn key={t} ghost interactive={interactive} onClick={() => assign(w.id, t)}>{t}</Btn>)}
                  </div>
                )}
                {w.state === 'progress' && <div className="mt-3"><Btn hue={HUE} interactive={interactive} onClick={() => close(w.id)}><Icon name="check" size={12} /> Close work order</Btn></div>}
              </Panel>
            ))}
          </div>
          <p className="mt-4 text-[11.5px] text-fg/64">Spare parts used on a work order are deducted from the stores and charged to the asset's maintenance cost.</p>
        </div>
      )}

      {view === 'costing' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Product costing" sub="Standard cost per unit from material prices, routing hours, metered energy and overhead" actions={<Seg options={Object.keys(costProducts)} value={product} onChange={(v) => setProduct(v as CostKey)} interactive={interactive} />} />
          <div className="grid min-h-0 flex-1 grid-cols-[300px_1fr] gap-4">
            <Panel className="flex flex-col items-center justify-center">
              <Donut segments={cp.parts.map(([, v], i) => ({ value: v, color: partColors[i] }))} size={190} thickness={22}>
                <div><p className="text-[11px] text-fg/64">Unit cost</p><p className="text-[20px] font-semibold tabular-nums">{etb(cost)}</p></div>
              </Donut>
              <p className="mt-4 text-[12px] text-fg/66">Selling price {etb(cp.price)}</p>
              <p className={cn('text-[16px] font-semibold', margin >= 20 ? 'text-[#0a6e45]' : 'text-[#8a5208]')}>Gross margin {margin}%</p>
              {margin < 20 && <span className="mt-2"><Status tone="amber">Below 20% · flagged to finance</Status></span>}
            </Panel>
            <Panel title="Cost breakdown per unit">
              <ul className="flex flex-col gap-3">
                {cp.parts.map(([k, v], i) => (
                  <li key={k}>
                    <div className="flex justify-between text-[12.5px]"><span className="flex items-center gap-2 text-fg/86"><span className="size-2.5 rounded-sm" style={{ background: partColors[i] }} />{k}</span><span className="tabular-nums">{etb(v)} · {Math.round((v / cost) * 100)}%</span></div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-fg/[0.07]"><div className="h-full rounded-full" style={{ width: `${(v / cost) * 100}%`, background: partColors[i] }} /></div>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-lg bg-fg/[0.04] px-3 py-2 text-[11.5px] text-fg/72">When a supplier price changes in procurement, every product that uses the material is re-costed and margins below 20% are flagged to finance.</p>
            </Panel>
          </div>
        </div>
      )}
    </AppShell>
  )
}
