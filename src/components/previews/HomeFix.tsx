import { useState } from 'react'
import { Icon, type IconName } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Avatar, Btn, Kpi, PageTitle, Panel, Seg, Status, etb, type PreviewProps, type View } from './kit'

const HUE = '#0f5f8a'

export const homefixViews: View[] = [
  { id: 'counter', label: 'Counter sale', icon: 'cart' },
  { id: 'services', label: 'Repair requests', icon: 'wrench' },
  { id: 'stock', label: 'Stock', icon: 'box' },
]

type Item = { id: string; name: string; cat: string; price: number; unit: string; stock: number; min: number; icon: IconName }
const initialItems: Item[] = [
  { id: 'i1', name: 'Interior paint 4 L, white', cat: 'Paint', price: 1450, unit: 'can', stock: 34, min: 12, icon: 'layers' },
  { id: 'i2', name: 'PPR pipe 20 mm (4 m)', cat: 'Plumbing', price: 320, unit: 'pc', stock: 8, min: 25, icon: 'wrench' },
  { id: 'i3', name: 'Mixer tap, kitchen', cat: 'Plumbing', price: 2800, unit: 'pc', stock: 6, min: 4, icon: 'wrench' },
  { id: 'i4', name: 'Cable 2.5 mm² (100 m)', cat: 'Electrical', price: 6900, unit: 'roll', stock: 3, min: 5, icon: 'bolt' },
  { id: 'i5', name: 'LED bulb 12 W', cat: 'Electrical', price: 180, unit: 'pc', stock: 140, min: 50, icon: 'bolt' },
  { id: 'i6', name: 'Wall socket, double', cat: 'Electrical', price: 260, unit: 'pc', stock: 46, min: 20, icon: 'bolt' },
  { id: 'i7', name: 'Cement 50 kg', cat: 'Building', price: 1150, unit: 'bag', stock: 60, min: 40, icon: 'box' },
  { id: 'i8', name: 'Door lock set', cat: 'Hardware', price: 1650, unit: 'pc', stock: 11, min: 6, icon: 'shield' },
]

type Job = { id: string; customer: string; area: string; what: string; kind: string; when: string; tech: string | null; state: 'new' | 'scheduled' | 'done'; quote: number }
const initialJobs: Job[] = [
  { id: 'J-310', customer: 'Meron Alemayehu', area: 'Bole, near Edna Mall', what: 'Leaking kitchen sink and tap replacement', kind: 'Plumbing', when: 'Today 15:00', tech: null, state: 'new', quote: 3900 },
  { id: 'J-309', customer: 'Samuel Getahun', area: 'CMC', what: 'Two sockets not working, check wiring', kind: 'Electrical', when: 'Today 17:30', tech: null, state: 'new', quote: 1800 },
  { id: 'J-307', customer: 'Hanna Tesfaye', area: 'Sarbet', what: 'Paint living room (32 m²)', kind: 'Painting', when: 'Tomorrow 08:00', tech: 'Abebe (painter)', state: 'scheduled', quote: 14500 },
  { id: 'J-305', customer: 'Dawit Mengistu', area: 'Kazanchis', what: 'Change front door lock', kind: 'Carpentry', when: 'Yesterday', tech: 'Tesfaye (carpenter)', state: 'done', quote: 2400 },
]
const techs: Record<string, string> = { Plumbing: 'Getu (plumber)', Electrical: 'Biruk (electrician)', Painting: 'Abebe (painter)', Carpentry: 'Tesfaye (carpenter)' }

export function HomeFixPreview({ view = 'counter', onViewChange, interactive }: PreviewProps) {
  const [items, setItems] = useState(initialItems)
  const [cat, setCat] = useState('All')
  const [cart, setCart] = useState<Record<string, number>>({ i1: 2, i5: 6 })
  const [sold, setSold] = useState<number | null>(null)
  const [jobs, setJobs] = useState(initialJobs)
  const [ordered, setOrdered] = useState<string[]>([])
  const [announce, setAnnounce] = useState('')

  const add = (id: string) => {
    setSold(null)
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }))
  }
  const remove = (id: string) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) - 1) }))
  const lines = Object.entries(cart).filter(([, q]) => q > 0).map(([id, q]) => ({ item: items.find((i) => i.id === id)!, q }))
  const subtotal = lines.reduce((s, l) => s + l.item.price * l.q, 0)
  const vat = subtotal * 0.15
  const charge = () => {
    setItems((all) => all.map((i) => ({ ...i, stock: i.stock - (cart[i.id] ?? 0) })))
    setSold(subtotal + vat)
    setCart({})
    setAnnounce(`Sale completed: ${etb(subtotal + vat)}. Stock updated.`)
  }
  const dispatch = (id: string) => {
    setJobs((all) => all.map((j) => (j.id === id ? { ...j, tech: techs[j.kind], state: 'scheduled' } : j)))
    const j = jobs.find((x) => x.id === id)
    if (j) setAnnounce(`${techs[j.kind]} dispatched to ${j.customer}. Customer notified by SMS.`)
  }
  const finish = (id: string) => {
    setJobs((all) => all.map((j) => (j.id === id ? { ...j, state: 'done' } : j)))
    setAnnounce(`${id} completed and invoiced`)
  }
  const reorder = (id: string) => {
    setOrdered((o) => [...o, id])
    const i = items.find((x) => x.id === id)
    if (i) setAnnounce(`Reorder sent to the supplier for ${i.name}`)
  }

  const shown = items.filter((i) => cat === 'All' || i.cat === cat)
  const low = items.filter((i) => i.stock < i.min)

  return (
    <AppShell brand="HomeFix" hue={HUE} views={homefixViews} active={view} onNav={onViewChange} interactive={interactive} user="EK" search="Search items, jobs, customers…" extraNav={[{ label: 'Customers', icon: 'users' }, { label: 'Suppliers', icon: 'truck' }, { label: 'Reports', icon: 'chart' }]}>
      <p className="sr-only" aria-live="polite">{announce}</p>

      {view === 'counter' && (
        <div className="grid h-full grid-cols-[1fr_290px] gap-4">
          <div className="flex min-h-0 flex-col">
            <PageTitle title="Counter sale" sub="Bole branch · demo data" actions={<Seg options={['All', 'Paint', 'Plumbing', 'Electrical', 'Building', 'Hardware']} value={cat} onChange={setCat} interactive={interactive} />} />
            <div className="grid grid-cols-4 content-start gap-3">
              {shown.map((i) => (
                <button key={i.id} type="button" tabIndex={interactive ? 0 : -1} onClick={() => add(i.id)} className="flex flex-col rounded-xl border border-fg/[0.09] bg-white p-3 text-left transition hover:border-[color:var(--hue)]">
                  <span className="mb-2 grid size-9 place-items-center rounded-lg bg-fg/[0.05] text-fg/70"><Icon name={i.icon} size={16} /></span>
                  <span className="text-[12.5px] font-medium leading-snug text-fg/90">{i.name}</span>
                  <span className="mt-auto flex items-center justify-between pt-2">
                    <span className="text-[13px] font-semibold tabular-nums">{etb(i.price)}</span>
                    <span className={cn('text-[11px]', i.stock < i.min ? 'text-[#a82727]' : 'text-fg/62')}>{i.stock} in stock</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <Panel title="Current sale" className="flex flex-col">
            {sold !== null ? (
              <div className="py-6 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#0d8050] text-white"><Icon name="check" size={24} /></span>
                <p className="mt-3 text-[14px] font-semibold">Paid · {etb(sold)}</p>
                <p className="mt-1 text-[12px] text-fg/66">Receipt printed. Stock levels updated.</p>
              </div>
            ) : lines.length === 0 ? (
              <p className="py-8 text-center text-[12px] text-fg/62">Tap an item to add it.</p>
            ) : (
              <>
                <ul className="flex flex-col gap-2">
                  {lines.map(({ item, q }) => (
                    <li key={item.id} className="flex items-center gap-2 text-[12px]">
                      <span className="min-w-0 flex-1 truncate text-fg/86">{item.name}</span>
                      <button type="button" tabIndex={interactive ? 0 : -1} onClick={() => remove(item.id)} className="grid size-5 place-items-center rounded text-fg/60 hover:bg-fg/[0.06]" aria-label={`Remove one ${item.name}`}><Icon name="minus" size={11} /></button>
                      <span className="w-4 text-center tabular-nums">{q}</span>
                      <button type="button" tabIndex={interactive ? 0 : -1} onClick={() => add(item.id)} className="grid size-5 place-items-center rounded text-fg/60 hover:bg-fg/[0.06]" aria-label={`Add one ${item.name}`}><Icon name="plus" size={11} /></button>
                      <span className="w-20 text-right tabular-nums">{etb(item.price * q)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-fg/[0.08] pt-3 text-[12px]"><span className="text-fg/66">VAT 15%</span><span className="tabular-nums">{etb(vat)}</span></div>
                <div className="mt-1 flex justify-between text-[14px] font-semibold"><span>Total</span><span className="tabular-nums">{etb(subtotal + vat)}</span></div>
                <div className="mt-4 flex gap-2">
                  <Btn hue={HUE} interactive={interactive} onClick={charge}><Icon name="card" size={13} /> Charge</Btn>
                  <Btn ghost interactive={interactive} onClick={() => onViewChange?.('services')}><Icon name="wrench" size={13} /> Add installation</Btn>
                </div>
              </>
            )}
          </Panel>
        </div>
      )}

      {view === 'services' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="Repair & maintenance requests" sub="Customers book a technician by phone, Telegram or the website; materials come from the store's own stock" />
          <div className="grid grid-cols-3 gap-3">
            <Kpi label="New requests" value={String(jobs.filter((j) => j.state === 'new').length)} />
            <Kpi label="Scheduled" value={String(jobs.filter((j) => j.state === 'scheduled').length)} />
            <Kpi label="Service revenue (month)" value={etb(182300)} delta={21} />
          </div>
          <ul className="flex flex-col gap-2.5">
            {jobs.map((j) => (
              <li key={j.id} className={cn('flex items-center gap-3 rounded-xl border border-fg/[0.09] px-4 py-3', j.state === 'done' && 'bg-fg/[0.035]')}>
                <Avatar name={j.customer} color={HUE} />
                <div className="min-w-0">
                  <p className="text-[12.5px] text-fg/90"><span className="font-medium">{j.what}</span></p>
                  <p className="text-[11.5px] text-fg/64">{j.id} · {j.customer} · {j.area} · {j.when}</p>
                </div>
                <span className="ml-auto shrink-0 text-[12px] tabular-nums text-fg/78">Quote {etb(j.quote)}</span>
                <span className="shrink-0"><Status tone={j.kind === 'Plumbing' ? 'blue' : j.kind === 'Electrical' ? 'amber' : j.kind === 'Painting' ? 'violet' : 'gray'}>{j.kind}</Status></span>
                <span className="w-[190px] shrink-0 text-right">
                  {j.state === 'new' && <Btn hue={HUE} interactive={interactive} onClick={() => dispatch(j.id)}><Icon name="send" size={12} /> Dispatch {techs[j.kind].split(' ')[0]}</Btn>}
                  {j.state === 'scheduled' && <Btn ghost interactive={interactive} onClick={() => finish(j.id)}><Icon name="check" size={12} /> Done · {j.tech?.split(' ')[0]}</Btn>}
                  {j.state === 'done' && <Status tone="green">Completed & invoiced</Status>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {view === 'stock' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Stock" sub={`${low.length} items below their minimum level`} />
          <div className="overflow-hidden rounded-xl border border-fg/[0.09]">
            <table className="w-full text-left text-[12.5px]">
              <thead className="bg-fg/[0.03] text-[11px] uppercase tracking-wide text-fg/62">
                <tr>{['Item', 'Category', 'In stock', 'Minimum', 'Price', ''].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h || <span className="sr-only">Actions</span>}</th>)}</tr>
              </thead>
              <tbody>
                {items.map((i) => (
                  <tr key={i.id} className="border-t border-fg/[0.07]">
                    <td className="px-4 py-2.5 text-fg/90">{i.name}</td>
                    <td className="px-4 text-fg/78">{i.cat}</td>
                    <td className={cn('px-4 tabular-nums', i.stock < i.min ? 'font-medium text-[#a82727]' : 'text-fg/82')}>{i.stock} {i.unit}</td>
                    <td className="px-4 tabular-nums text-fg/78">{i.min}</td>
                    <td className="px-4 tabular-nums text-fg/82">{etb(i.price)}</td>
                    <td className="px-4 text-right">{i.stock < i.min && (ordered.includes(i.id) ? <Status tone="blue">Reorder sent</Status> : <Btn ghost interactive={interactive} onClick={() => reorder(i.id)}><Icon name="truck" size={12} /> Reorder {i.min * 2 - i.stock}</Btn>)}</td>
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
