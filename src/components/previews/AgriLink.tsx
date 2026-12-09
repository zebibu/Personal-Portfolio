import { useEffect, useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Btn, Kpi, PageTitle, Panel, Seg, Status, etb, type PreviewProps, type View } from './kit'

const HUE = '#a16207'

export const agriViews: View[] = [
  { id: 'market', label: 'City market', icon: 'cart' },
  { id: 'supply', label: 'Farmer offers', icon: 'users' },
  { id: 'logistics', label: 'Collection & delivery', icon: 'truck' },
  { id: 'payouts', label: 'Farmer payouts', icon: 'card' },
]

type Product = { id: string; name: string; origin: string; coop: string; price: number; unit: string; stock: number; cat: string; tone: string }
const products: Product[] = [
  { id: 'p1', name: 'Red onions', origin: 'Meki, East Shewa', coop: 'Meki Batu Union', price: 58, unit: 'kg', stock: 1800, cat: 'Vegetables', tone: '#9f1239' },
  { id: 'p2', name: 'Tomatoes', origin: 'Ziway', coop: 'Ziway Growers', price: 46, unit: 'kg', stock: 1200, cat: 'Vegetables', tone: '#c2410c' },
  { id: 'p3', name: 'White teff (magna)', origin: 'Ada’a, Bishoftu', coop: 'Ada’a Teff Coop', price: 165, unit: 'kg', stock: 4200, cat: 'Grains', tone: '#a16207' },
  { id: 'p4', name: 'Avocado', origin: 'Wondo Genet', coop: 'Sidama Fruit Coop', price: 72, unit: 'kg', stock: 650, cat: 'Fruit', tone: '#3f6212' },
  { id: 'p5', name: 'Honey (white)', origin: 'Tigray highlands', coop: 'Atsbi Beekeepers', price: 690, unit: 'kg', stock: 140, cat: 'Other', tone: '#b45309' },
  { id: 'p6', name: 'Potatoes', origin: 'Holeta', coop: 'Holeta Farmers', price: 38, unit: 'kg', stock: 2600, cat: 'Vegetables', tone: '#8a5208' },
  { id: 'p7', name: 'Bananas', origin: 'Arba Minch', coop: 'Gamo Fruit Union', price: 44, unit: 'kg', stock: 900, cat: 'Fruit', tone: '#ca8a04' },
  { id: 'p8', name: 'Chickpeas', origin: 'Debre Zeit', coop: 'Ada’a Teff Coop', price: 98, unit: 'kg', stock: 1500, cat: 'Grains', tone: '#78716c' },
]

type Offer = { id: string; farmer: string; village: string; crop: string; qty: number; ask: number; market: number; state: 'new' | 'accepted' | 'declined' }
const initialOffers: Offer[] = [
  { id: 'o1', farmer: 'Ato Kebede Tola', village: 'Meki', crop: 'Red onions', qty: 600, ask: 41, market: 58, state: 'new' },
  { id: 'o2', farmer: 'W/ro Almaz Debebe', village: 'Holeta', crop: 'Potatoes', qty: 900, ask: 26, market: 38, state: 'new' },
  { id: 'o3', farmer: 'Ato Getachew Bayu', village: 'Ziway', crop: 'Tomatoes', qty: 400, ask: 34, market: 46, state: 'accepted' },
  { id: 'o4', farmer: 'W/ro Fatuma Ali', village: 'Wondo Genet', crop: 'Avocado', qty: 250, ask: 60, market: 72, state: 'new' },
]

const stages = ['Collect at hub', 'On the road', 'Addis warehouse', 'Out for delivery', 'Delivered'] as const
type Trip = { id: string; truck: string; driver: string; route: string; load: string; stage: number; eta: string }
const initialTrips: Trip[] = [
  { id: 'TR-118', truck: 'Isuzu NPR · 3-A 41872', driver: 'Solomon T.', route: 'Meki hub → Addis', load: '2.1 t onions, tomatoes', stage: 1, eta: '13:40' },
  { id: 'TR-119', truck: 'Isuzu FSR · 3-A 52210', driver: 'Mulu A.', route: 'Holeta hub → Addis', load: '3.4 t potatoes', stage: 0, eta: '15:10' },
  { id: 'TR-120', truck: 'Van · 3-B 11908', driver: 'Yared K.', route: 'Addis warehouse → Bole, CMC', load: '38 orders', stage: 3, eta: '12:30' },
  { id: 'TR-117', truck: 'Van · 3-B 10433', driver: 'Hana M.', route: 'Addis warehouse → Piassa, Merkato', load: '52 orders', stage: 4, eta: 'Done' },
]

type Payout = { id: string; farmer: string; crop: string; kg: number; rate: number; paid: boolean; wallet: string }
const initialPayouts: Payout[] = [
  { id: 'y1', farmer: 'Ato Getachew Bayu', crop: 'Tomatoes', kg: 400, rate: 34, paid: false, wallet: 'Telebirr' },
  { id: 'y2', farmer: 'W/ro Senait Woldu', crop: 'White teff', kg: 1200, rate: 128, paid: false, wallet: 'CBE Birr' },
  { id: 'y3', farmer: 'Ato Dereje Fikru', crop: 'Red onions', kg: 750, rate: 40, paid: true, wallet: 'Telebirr' },
  { id: 'y4', farmer: 'W/ro Mekdes Hailu', crop: 'Bananas', kg: 500, rate: 31, paid: true, wallet: 'Telebirr' },
]

export function AgriLinkPreview({ view = 'market', onViewChange, interactive }: PreviewProps) {
  const [cat, setCat] = useState('All')
  const [cart, setCart] = useState<Record<string, number>>({ p3: 5 })
  const [placed, setPlaced] = useState(false)
  const [offers, setOffers] = useState(initialOffers)
  const [trips, setTrips] = useState(initialTrips)
  const [payouts, setPayouts] = useState(initialPayouts)
  const [announce, setAnnounce] = useState('')

  useEffect(() => {
    if (!placed) return
    const t = setTimeout(() => setPlaced(false), 4000)
    return () => clearTimeout(t)
  }, [placed])

  const add = (id: string) => {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 5 }))
    const p = products.find((x) => x.id === id)
    if (p) setAnnounce(`Added 5 kg of ${p.name} to the order`)
  }
  const checkout = () => {
    setCart({})
    setPlaced(true)
    setAnnounce('Order placed. Delivery tomorrow morning.')
  }
  const decide = (id: string, state: 'accepted' | 'declined') => {
    setOffers((all) => all.map((o) => (o.id === id ? { ...o, state } : o)))
    const o = offers.find((x) => x.id === id)
    if (o) setAnnounce(`${o.crop} offer from ${o.farmer} ${state}. The farmer is notified by SMS.`)
  }
  const advance = (id: string) => {
    setTrips((all) => all.map((t) => (t.id === id ? { ...t, stage: Math.min(t.stage + 1, stages.length - 1), eta: t.stage + 1 >= stages.length - 1 ? 'Done' : t.eta } : t)))
    const t = trips.find((x) => x.id === id)
    if (t) setAnnounce(`${t.id} moved to ${stages[Math.min(t.stage + 1, stages.length - 1)]}`)
  }
  const pay = (id: string) => {
    setPayouts((all) => all.map((p) => (p.id === id ? { ...p, paid: true } : p)))
    const p = payouts.find((x) => x.id === id)
    if (p) setAnnounce(`${etb(p.kg * p.rate)} sent to ${p.farmer} on ${p.wallet}`)
  }

  const items = Object.entries(cart).filter(([, q]) => q > 0)
  const total = items.reduce((s, [id, q]) => s + (products.find((p) => p.id === id)?.price ?? 0) * q, 0)
  const shown = products.filter((p) => cat === 'All' || p.cat === cat)
  const unpaid = payouts.filter((p) => !p.paid).reduce((s, p) => s + p.kg * p.rate, 0)

  return (
    <AppShell brand="AgriLink" hue={HUE} views={agriViews} active={view} onNav={onViewChange} interactive={interactive} user="RB" search="Search produce, farmers, trips…" extraNav={[{ label: 'Collection hubs', icon: 'mapPin' }, { label: 'Price index', icon: 'chart' }]}>
      <p className="sr-only" aria-live="polite">{announce}</p>

      {view === 'market' && (
        <div className="grid h-full grid-cols-[1fr_270px] gap-4">
          <div className="flex min-h-0 flex-col">
            <PageTitle title="Fresh from the farm" sub="Shops, restaurants and households in Addis Ababa buy straight from rural cooperatives" actions={<Seg options={['All', 'Vegetables', 'Fruit', 'Grains', 'Other']} value={cat} onChange={setCat} interactive={interactive} />} />
            <div className="grid grid-cols-4 content-start gap-3">
              {shown.map((p) => (
                <div key={p.id} className="flex flex-col rounded-xl border border-fg/[0.09] bg-white p-3">
                  <div className="mb-2.5 grid h-16 place-items-center rounded-lg text-white" style={{ background: p.tone }}><Icon name="box" size={22} /></div>
                  <p className="text-[12.5px] font-medium text-fg/90">{p.name}</p>
                  <p className="flex items-center gap-1 text-[11px] text-fg/64"><Icon name="mapPin" size={11} /> {p.origin}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[13px] font-semibold tabular-nums">{etb(p.price)}<span className="text-[11px] font-normal text-fg/62">/{p.unit}</span></span>
                    <button type="button" tabIndex={interactive ? 0 : -1} onClick={() => add(p.id)} className="grid size-7 place-items-center rounded-lg text-white" style={{ background: HUE }} aria-label={`Add 5 kg of ${p.name}`}><Icon name="plus" size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Panel title="Your order" className="flex flex-col">
            {placed ? (
              <div className="py-6 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#0d8050] text-white"><Icon name="check" size={24} /></span>
                <p className="mt-3 text-[14px] font-semibold">Order placed</p>
                <p className="mt-1 text-[12px] text-fg/66">Delivery tomorrow 08:00–11:00. Track it by SMS.</p>
              </div>
            ) : items.length === 0 ? (
              <p className="py-8 text-center text-[12px] text-fg/62">Your order is empty.</p>
            ) : (
              <>
                <ul className="flex flex-col gap-2">
                  {items.map(([id, q]) => {
                    const p = products.find((x) => x.id === id)!
                    return (
                      <li key={id} className="flex justify-between text-[12px]">
                        <span className="text-fg/86">{p.name} <span className="text-fg/62">· {q} kg</span></span>
                        <span className="tabular-nums">{etb(p.price * q)}</span>
                      </li>
                    )
                  })}
                </ul>
                <div className="mt-3 flex justify-between border-t border-fg/[0.08] pt-3 text-[12px]"><span className="text-fg/66">Delivery</span><span>{etb(150)}</span></div>
                <div className="mt-1 flex justify-between text-[14px] font-semibold"><span>Total</span><span className="tabular-nums">{etb(total + 150)}</span></div>
                <div className="mt-4"><Btn hue={HUE} interactive={interactive} onClick={checkout}>Pay with Telebirr</Btn></div>
              </>
            )}
            <p className="mt-auto pt-4 text-[11px] text-fg/62">Every product shows its cooperative and village, so buyers know where food comes from.</p>
          </Panel>
        </div>
      )}

      {view === 'supply' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Harvest offers from farmers" sub="Farmers offer a harvest by USSD/SMS or through their cooperative; AgriLink shows the fair farm-gate price" />
          <div className="grid grid-cols-2 gap-3">
            {offers.map((o) => (
              <Panel key={o.id} className={cn(o.state === 'declined' && 'bg-fg/[0.035]')}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[13px] font-medium text-fg/90">{o.crop} · {o.qty.toLocaleString('en-US')} kg</p>
                    <p className="text-[11.5px] text-fg/66">{o.farmer} · {o.village}</p>
                  </div>
                  {o.state === 'new' ? <Status tone="blue">New offer</Status> : o.state === 'accepted' ? <Status tone="green">Accepted</Status> : <Status tone="gray">Declined</Status>}
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-[12px]">
                  <div className="rounded-lg bg-fg/[0.04] px-2.5 py-2"><p className="text-[10.5px] text-fg/64">Farmer asks</p><p className="font-semibold tabular-nums">{etb(o.ask)}/kg</p></div>
                  <div className="rounded-lg bg-fg/[0.04] px-2.5 py-2"><p className="text-[10.5px] text-fg/64">City price</p><p className="font-semibold tabular-nums">{etb(o.market)}/kg</p></div>
                  <div className="rounded-lg bg-fg/[0.04] px-2.5 py-2"><p className="text-[10.5px] text-fg/64">Farmer share</p><p className="font-semibold tabular-nums">{Math.round((o.ask / o.market) * 100)}%</p></div>
                </div>
                {o.state === 'new' && (
                  <div className="mt-3 flex gap-2">
                    <Btn hue={HUE} interactive={interactive} onClick={() => decide(o.id, 'accepted')}><Icon name="check" size={12} /> Accept & book pickup</Btn>
                    <Btn ghost interactive={interactive} onClick={() => decide(o.id, 'declined')}>Decline</Btn>
                  </div>
                )}
              </Panel>
            ))}
          </div>
          <p className="mt-4 text-[11.5px] text-fg/64">Accepted offers are added to the next collection run from the nearest hub.</p>
        </div>
      )}

      {view === 'logistics' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Collection & delivery" sub="Rural hub → Addis warehouse → customer · drivers update each step from their phone" />
          <div className="mb-3 grid grid-cols-5 gap-2">
            {stages.map((s, i) => (
              <div key={s} className="rounded-lg bg-fg/[0.04] px-3 py-2 text-[11.5px]">
                <p className="text-fg/66">{s}</p>
                <p className="text-[16px] font-semibold tabular-nums">{trips.filter((t) => t.stage === i).length}</p>
              </div>
            ))}
          </div>
          <ul className="flex flex-col gap-2.5">
            {trips.map((t) => (
              <li key={t.id} className="rounded-xl border border-fg/[0.09] px-4 py-3">
                <div className="flex items-center gap-3">
                  <Icon name="truck" size={16} className="text-fg/66" />
                  <span className="font-mono text-[11.5px] text-fg/66">{t.id}</span>
                  <span className="text-[12.5px] font-medium text-fg/90">{t.route}</span>
                  <span className="text-[11.5px] text-fg/64">· {t.load} · {t.driver}</span>
                  <span className="ml-auto text-[11.5px] text-fg/66">{t.eta === 'Done' ? 'Completed 11:05' : `ETA ${t.eta}`}</span>
                  {t.stage < stages.length - 1 ? <Btn ghost interactive={interactive} onClick={() => advance(t.id)}>Next step <Icon name="arrowRight" size={12} /></Btn> : <Status tone="green">Delivered</Status>}
                </div>
                <div className="mt-2.5 flex gap-1" role="img" aria-label={`${t.id} is at ${stages[t.stage]}`}>
                  {stages.map((s, i) => <span key={s} className="h-1.5 flex-1 rounded-full" style={{ background: i <= t.stage ? HUE : 'rgba(15,20,30,0.08)' }} />)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {view === 'payouts' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="Farmer payouts" sub="Farmers are paid to their mobile wallet once the warehouse confirms weight and quality" />
          <div className="grid grid-cols-3 gap-3">
            <Kpi label="Paid to farmers this month" value={etb(1284000)} delta={18} />
            <Kpi label="Waiting for payout" value={etb(unpaid)} />
            <Kpi label="Average days to pay" value="1.4" />
          </div>
          <div className="overflow-hidden rounded-xl border border-fg/[0.09]">
            <table className="w-full text-left text-[12.5px]">
              <thead className="bg-fg/[0.03] text-[11px] uppercase tracking-wide text-fg/62">
                <tr>{['Farmer', 'Delivered', 'Rate', 'Amount', 'Wallet', ''].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h || <span className="sr-only">Actions</span>}</th>)}</tr>
              </thead>
              <tbody>
                {payouts.map((p) => (
                  <tr key={p.id} className="border-t border-fg/[0.07]">
                    <td className="px-4 py-3 text-fg/90">{p.farmer}</td>
                    <td className="px-4 text-fg/82">{p.kg.toLocaleString('en-US')} kg {p.crop.toLowerCase()}</td>
                    <td className="px-4 tabular-nums text-fg/82">{etb(p.rate)}/kg</td>
                    <td className="px-4 font-medium tabular-nums">{etb(p.kg * p.rate)}</td>
                    <td className="px-4 text-fg/78">{p.wallet}</td>
                    <td className="px-4 text-right">{p.paid ? <Status tone="green">Paid</Status> : <Btn hue={HUE} interactive={interactive} onClick={() => pay(p.id)}><Icon name="send" size={12} /> Pay now</Btn>}</td>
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
