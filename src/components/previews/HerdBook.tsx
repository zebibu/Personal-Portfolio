import { useState } from 'react'
import { AreaChart, BarChart } from '@/components/charts/Charts'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Btn, Kpi, PageTitle, Panel, Seg, Status, etb, type PreviewProps, type View } from './kit'

const HUE = '#3f6212'

export const herdViews: View[] = [
  { id: 'farm', label: 'Farm overview', icon: 'home' },
  { id: 'animals', label: 'Animals', icon: 'heart' },
  { id: 'health', label: 'Health & vaccines', icon: 'shield' },
  { id: 'production', label: 'Milk, eggs & feed', icon: 'box' },
]

type Species = 'Cattle' | 'Sheep' | 'Poultry'
type Animal = { tag: string; name: string; species: Species; breed: string; age: string; weight: string; state: 'healthy' | 'treatment' | 'pregnant'; note: string }
const animals: Animal[] = [
  { tag: 'C-014', name: 'Tsehay', species: 'Cattle', breed: 'Holstein × Boran', age: '4 y', weight: '465 kg', state: 'healthy', note: 'Milking · 16 L/day' },
  { tag: 'C-021', name: 'Bilen', species: 'Cattle', breed: 'Holstein × Boran', age: '3 y', weight: '430 kg', state: 'pregnant', note: 'Calving due 28 Dec' },
  { tag: 'C-033', name: 'Gebeya', species: 'Cattle', breed: 'Jersey', age: '5 y', weight: '390 kg', state: 'treatment', note: 'Mastitis · day 2 of 5' },
  { tag: 'C-040', name: 'Abeba', species: 'Cattle', breed: 'Boran', age: '2 y', weight: '310 kg', state: 'healthy', note: 'Heifer · first breeding Jan' },
  { tag: 'S-107', name: 'Flock A (ewes)', species: 'Sheep', breed: 'Menz', age: 'mixed', weight: 'avg 28 kg', state: 'healthy', note: '42 head · grazing plot 2' },
  { tag: 'S-112', name: 'Flock B (lambs)', species: 'Sheep', breed: 'Washera', age: '3–5 mo', weight: 'avg 17 kg', state: 'healthy', note: '26 head · ready Feb' },
  { tag: 'P-201', name: 'House 1 layers', species: 'Poultry', breed: 'Bovans Brown', age: '34 wk', weight: '—', state: 'healthy', note: '1,200 birds · 91% lay rate' },
  { tag: 'P-202', name: 'House 2 broilers', species: 'Poultry', breed: 'Cobb 500', age: '4 wk', weight: 'avg 1.6 kg', state: 'treatment', note: '800 birds · vitamins in water' },
]
const stateMeta = { healthy: { tone: 'green', label: 'Healthy' }, treatment: { tone: 'red', label: 'Under treatment' }, pregnant: { tone: 'violet', label: 'Pregnant' } } as const

type Task = { id: string; what: string; who: string; due: string; overdue?: boolean; species: Species }
const initialTasks: Task[] = [
  { id: 't1', what: 'Newcastle disease vaccine', who: 'House 2 broilers (800)', due: 'Today', overdue: true, species: 'Poultry' },
  { id: 't2', what: 'Mastitis treatment · antibiotic', who: 'C-033 Gebeya', due: 'Today 17:00', species: 'Cattle' },
  { id: 't3', what: 'Deworming', who: 'Flock A ewes (42)', due: 'Tomorrow', species: 'Sheep' },
  { id: 't4', what: 'Lumpy skin disease vaccine', who: 'All cattle (4)', due: '14 Dec', species: 'Cattle' },
  { id: 't5', what: 'Pregnancy check · vet visit', who: 'C-021 Bilen', due: '18 Dec', species: 'Cattle' },
  { id: 't6', what: 'Sheep pox vaccine', who: 'Flock B lambs (26)', due: '20 Dec', species: 'Sheep' },
]

type Feed = { name: string; stock: number; perDay: number; unit: string; price: number }
const initialFeed: Feed[] = [
  { name: 'Dairy concentrate', stock: 380, perDay: 24, unit: 'kg', price: 38 },
  { name: 'Layer mash', stock: 520, perDay: 140, unit: 'kg', price: 42 },
  { name: 'Broiler finisher', stock: 900, perDay: 110, unit: 'kg', price: 45 },
  { name: 'Hay bales', stock: 64, perDay: 6, unit: 'bales', price: 180 },
]

export function HerdBookPreview({ view = 'farm', onViewChange, interactive }: PreviewProps) {
  const [species, setSpecies] = useState<'All' | Species>('All')
  const [tasks, setTasks] = useState(initialTasks)
  const [done, setDone] = useState<string[]>([])
  const [feed, setFeed] = useState(initialFeed)
  const [ordered, setOrdered] = useState<string[]>([])
  const [milk, setMilk] = useState([52, 54, 51, 55, 57, 56, 58])
  const [eggs, setEggs] = useState([1068, 1082, 1075, 1090, 1094, 1088, 1092])
  const [entry, setEntry] = useState({ milk: 58, eggs: 1096 })
  const [logged, setLogged] = useState(false)
  const [announce, setAnnounce] = useState('')

  const complete = (id: string) => {
    setDone((d) => [...d, id])
    const t = tasks.find((x) => x.id === id)
    if (t) setAnnounce(`${t.what} marked done for ${t.who}`)
    setTimeout(() => setTasks((all) => all.filter((x) => x.id !== id)), 700)
  }
  const order = (name: string) => {
    setOrdered((o) => [...o, name])
    setAnnounce(`Purchase order created for ${name}`)
  }
  const log = () => {
    setMilk((m) => [...m.slice(1), entry.milk])
    setEggs((e) => [...e.slice(1), entry.eggs])
    setFeed((f) => f.map((x) => ({ ...x, stock: Math.max(0, x.stock - x.perDay) })))
    setLogged(true)
    setAnnounce(`Logged ${entry.milk} litres of milk and ${entry.eggs} eggs. Feed stock updated.`)
  }

  const shown = animals.filter((a) => species === 'All' || a.species === species)
  const shownTasks = tasks.filter((t) => species === 'All' || t.species === species)
  const daysLeft = (f: Feed) => Math.floor(f.stock / f.perDay)
  const step = (k: 'milk' | 'eggs', d: number) => setEntry((e) => ({ ...e, [k]: Math.max(0, e[k] + d) }))

  return (
    <AppShell brand="HerdBook" hue={HUE} views={herdViews} active={view} onNav={onViewChange} interactive={interactive} user="TG" search="Search tag, animal, flock…" extraNav={[{ label: 'Breeding', icon: 'calendar' }, { label: 'Sales', icon: 'chart' }]}>
      <p className="sr-only" aria-live="polite">{announce}</p>

      {view === 'farm' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="Lemlem Mixed Farm" sub="Debre Zeit (Bishoftu) · dairy, sheep and poultry · demo data" actions={<Btn hue={HUE} interactive={interactive} onClick={() => onViewChange?.('production')}><Icon name="plus" size={13} /> Log today</Btn>} />
          <div className="grid grid-cols-4 gap-3">
            <Kpi label="Cattle" value="4" />
            <Kpi label="Sheep" value="68" delta={8} />
            <Kpi label="Poultry" value="2,000" />
            <Kpi label="Sales this month" value={etb(186400)} delta={11} />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[1.2fr_1fr] gap-3">
            <Panel title="Milk · litres per day (last 7 days)">
              <AreaChart data={milk} color={HUE} height={150} width={520} labels={['Thu', 'Sat', 'Mon', 'Today']} />
              <div className="mt-4 grid grid-cols-3 gap-2 text-[12px]">
                {[['Eggs today', eggs[eggs.length - 1].toLocaleString('en-US')], ['Lay rate', '91%'], ['Broiler weight', '1.6 kg']].map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-fg/[0.04] px-3 py-2"><p className="text-[11px] text-fg/64">{k}</p><p className="font-semibold tabular-nums">{v}</p></div>
                ))}
              </div>
            </Panel>
            <Panel title="Needs attention" action={<span className="text-[11px] text-fg/62">SMS to the farm manager at 06:00</span>}>
              <ul className="flex flex-col gap-2 text-[12px]">
                <li className="flex items-start gap-2 rounded-lg bg-[#c62f2f]/[0.07] px-3 py-2"><Icon name="alert" size={14} className="mt-0.5 shrink-0 text-[#a82727]" /><span className="text-fg/86">Newcastle vaccine for House 2 broilers is overdue.</span></li>
                <li className="flex items-start gap-2 rounded-lg bg-[#b45309]/[0.08] px-3 py-2"><Icon name="box" size={14} className="mt-0.5 shrink-0 text-[#8a5208]" /><span className="text-fg/86">Layer mash runs out in {daysLeft(feed[1])} days at the current rate.</span></li>
                <li className="flex items-start gap-2 rounded-lg bg-[#6a3fe0]/[0.08] px-3 py-2"><Icon name="calendar" size={14} className="mt-0.5 shrink-0 text-[#6236d8]" /><span className="text-fg/86">Bilen (C-021) is due to calve on 28 Dec. Move to the calving pen by 21 Dec.</span></li>
                <li className="flex items-start gap-2 rounded-lg bg-fg/[0.04] px-3 py-2"><Icon name="cart" size={14} className="mt-0.5 shrink-0 text-fg/66" /><span className="text-fg/86">26 lambs in Flock B reach market weight in February, before Fasika demand peaks.</span></li>
              </ul>
            </Panel>
          </div>
        </div>
      )}

      {view === 'animals' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Animals" sub="Cattle are tracked one by one with ear tags; sheep and poultry by flock or house" actions={<Seg options={['All', 'Cattle', 'Sheep', 'Poultry']} value={species} onChange={(v) => setSpecies(v as typeof species)} interactive={interactive} />} />
          <div className="grid min-h-0 flex-1 grid-cols-2 content-start gap-3">
            {shown.map((a) => (
              <Panel key={a.tag} className="flex items-center gap-3 p-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl text-[11px] font-bold text-white" style={{ background: a.species === 'Cattle' ? HUE : a.species === 'Sheep' ? '#8a5208' : '#b45309' }}>{a.species[0]}</span>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-fg/90">{a.name} <span className="font-mono text-[11px] text-fg/62">{a.tag}</span></p>
                  <p className="text-[11.5px] text-fg/66">{a.breed} · {a.age} · {a.weight}</p>
                  <p className="text-[11.5px] text-fg/78">{a.note}</p>
                </div>
                <span className="ml-auto shrink-0"><Status tone={stateMeta[a.state].tone}>{stateMeta[a.state].label}</Status></span>
              </Panel>
            ))}
          </div>
        </div>
      )}

      {view === 'health' && (
        <div className="grid h-full grid-cols-[1.3fr_1fr] gap-4">
          <div className="flex min-h-0 flex-col">
            <PageTitle title="Health & vaccination schedule" sub="Generated from each species' vaccine calendar and the vet's treatment plans" actions={<Seg options={['All', 'Cattle', 'Sheep', 'Poultry']} value={species} onChange={(v) => setSpecies(v as typeof species)} interactive={interactive} />} />
            <ul className="flex flex-col gap-2">
              {shownTasks.map((t) => (
                <li key={t.id} className={cn('flex items-center gap-3 rounded-xl border border-fg/[0.09] px-4 py-3 transition', done.includes(t.id) && 'bg-[#0d8050]/[0.06]')}>
                  <Icon name="shield" size={16} className={t.overdue ? 'text-[#a82727]' : 'text-fg/60'} />
                  <div className="min-w-0">
                    <p className="text-[12.5px] text-fg/90">{t.what}</p>
                    <p className="text-[11.5px] text-fg/64">{t.who}</p>
                  </div>
                  <span className={cn('ml-auto text-[11.5px]', t.overdue ? 'font-medium text-[#a82727]' : 'text-fg/66')}>{t.overdue ? 'Overdue' : t.due}</span>
                  <Btn hue={HUE} interactive={interactive} onClick={() => complete(t.id)}><Icon name="check" size={12} /> {done.includes(t.id) ? 'Done' : 'Mark done'}</Btn>
                </li>
              ))}
              {shownTasks.length === 0 && <li className="rounded-xl border border-dashed border-fg/[0.14] py-8 text-center text-[12px] text-fg/62">Nothing due. Every animal is up to date.</li>}
            </ul>
          </div>
          <Panel title="Treatment record · C-033 Gebeya">
            <dl className="flex flex-col gap-2.5 text-[12px]">
              {[['Diagnosis', 'Clinical mastitis, rear left quarter'], ['Vet', 'Dr. Mulugeta Ayana'], ['Treatment', 'Intramammary antibiotic, 5 days'], ['Started', '8 Dec · day 2 of 5'], ['Milk withdrawal', 'Discard milk until 16 Dec']].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-fg/[0.07] pb-2"><dt className="text-fg/64">{k}</dt><dd className="text-right text-fg/88">{v}</dd></div>
              ))}
            </dl>
            <p className="mt-3 rounded-lg bg-[#b45309]/[0.08] px-3 py-2 text-[11.5px] text-[#8a5208]">Her milk is excluded from today's sales total automatically.</p>
          </Panel>
        </div>
      )}

      {view === 'production' && (
        <div className="grid h-full grid-cols-[270px_1fr] gap-4">
          <Panel title="Daily log · today">
            {(['milk', 'eggs'] as const).map((k) => (
              <div key={k} className="mb-4">
                <p className="text-[11.5px] text-fg/66">{k === 'milk' ? 'Milk collected (litres)' : 'Eggs collected'}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <button type="button" tabIndex={interactive ? 0 : -1} onClick={() => step(k, k === 'milk' ? -1 : -10)} className="grid size-9 place-items-center rounded-lg border border-fg/[0.12] hover:bg-fg/[0.05]" aria-label={`Decrease ${k}`}><Icon name="minus" size={14} /></button>
                  <span className="flex-1 text-center text-[24px] font-semibold tabular-nums">{entry[k].toLocaleString('en-US')}</span>
                  <button type="button" tabIndex={interactive ? 0 : -1} onClick={() => step(k, k === 'milk' ? 1 : 10)} className="grid size-9 place-items-center rounded-lg border border-fg/[0.12] hover:bg-fg/[0.05]" aria-label={`Increase ${k}`}><Icon name="plus" size={14} /></button>
                </div>
              </div>
            ))}
            <Btn hue={HUE} interactive={interactive} onClick={log}><Icon name="check" size={13} /> {logged ? 'Logged for today' : 'Save & deduct feed'}</Btn>
            <p className="mt-3 text-[11.5px] text-fg/64">Saving deducts today's feed ration from stock and updates the charts.</p>
            <div className="mt-4 h-[90px]"><BarChart data={eggs} color="#b45309" height={90} highlight={6} /></div>
            <p className="mt-1 text-center font-mono text-[10px] text-fg/62">Eggs · last 7 days</p>
          </Panel>
          <div className="flex min-h-0 flex-col">
            <PageTitle title="Feed stock" sub="Days left are calculated from each ration's daily use" />
            <div className="overflow-hidden rounded-xl border border-fg/[0.09]">
              <table className="w-full whitespace-nowrap text-left text-[12.5px]">
                <thead className="bg-fg/[0.03] text-[11px] uppercase tracking-wide text-fg/62">
                  <tr>{['Feed', 'In stock', 'Use / day', 'Days left', ''].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h || <span className="sr-only">Actions</span>}</th>)}</tr>
                </thead>
                <tbody>
                  {feed.map((f) => {
                    const d = daysLeft(f)
                    return (
                      <tr key={f.name} className="border-t border-fg/[0.07]">
                        <td className="px-4 py-3 text-fg/90">{f.name}</td>
                        <td className="px-4 tabular-nums text-fg/82">{f.stock} {f.unit}</td>
                        <td className="px-4 tabular-nums text-fg/82">{f.perDay} {f.unit}</td>
                        <td className="px-4"><Status tone={d <= 4 ? 'red' : d <= 10 ? 'amber' : 'green'}>{d} days</Status></td>
                        <td className="px-4 text-right">
                          {d <= 10 && (ordered.includes(f.name) ? <Status tone="blue">Ordered</Status> : <Btn ghost interactive={interactive} onClick={() => order(f.name)}><Icon name="cart" size={12} /> Order 14 days · {etb(f.perDay * 14 * f.price)}</Btn>)}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  )
}
