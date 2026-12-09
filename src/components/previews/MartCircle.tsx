import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Avatar, Btn, Kpi, PageTitle, Panel, Seg, Status, etb, type PreviewProps, type View } from './kit'

const HUE = '#be185d'

export const martViews: View[] = [
  { id: 'customers', label: 'Customers', icon: 'users' },
  { id: 'checkout', label: 'Checkout', icon: 'cart' },
  { id: 'credit', label: 'Credit accounts', icon: 'card' },
  { id: 'campaigns', label: 'Offers & messages', icon: 'send' },
]

type Tier = 'Gold' | 'Silver' | 'New'
type Customer = { id: string; name: string; phone: string; tier: Tier; points: number; spend: number; visits: number; last: string; credit: number; limit: number; fav: string[]; color: string }
const initialCustomers: Customer[] = [
  { id: 'c1', name: 'Tigist Bekele', phone: '0911 23 45 67', tier: 'Gold', points: 1840, spend: 38600, visits: 46, last: 'Today', credit: 0, limit: 5000, fav: ['Milk 1 L', 'Bread', 'Eggs (30)'], color: '#be185d' },
  { id: 'c2', name: 'Yohannes Abate', phone: '0922 88 10 41', tier: 'Gold', points: 1210, spend: 29400, visits: 38, last: 'Yesterday', credit: 2350, limit: 4000, fav: ['Coffee 1 kg', 'Sugar 1 kg', 'Oil 3 L'], color: '#2c49d8' },
  { id: 'c3', name: 'Selamawit Desta', phone: '0913 55 72 09', tier: 'Silver', points: 620, spend: 12800, visits: 21, last: '3 days ago', credit: 980, limit: 2000, fav: ['Pasta', 'Tomato paste', 'Rice 5 kg'], color: '#0a6e45' },
  { id: 'c4', name: 'Mohammed Ahmed', phone: '0930 41 16 88', tier: 'Silver', points: 455, spend: 9800, visits: 17, last: '12 days ago', credit: 0, limit: 2000, fav: ['Soft drinks', 'Biscuits'], color: '#b45309' },
  { id: 'c5', name: 'Rahel Girma', phone: '0944 27 63 15', tier: 'New', points: 60, spend: 1250, visits: 2, last: '21 days ago', credit: 0, limit: 1000, fav: ['Diapers', 'Baby wipes'], color: '#6236d8' },
  { id: 'c6', name: 'Bereket Tola', phone: '0911 90 33 72', tier: 'Silver', points: 380, spend: 8700, visits: 15, last: '5 days ago', credit: 3100, limit: 3000, fav: ['Teff flour', 'Lentils'], color: '#5b6271' },
]
const tierTone = { Gold: 'amber', Silver: 'gray', New: 'blue' } as const

const catalog = [
  { id: 'k1', name: 'Milk 1 L', price: 85 },
  { id: 'k2', name: 'Bread (6)', price: 60 },
  { id: 'k3', name: 'Eggs (30)', price: 390 },
  { id: 'k4', name: 'Coffee 1 kg', price: 720 },
  { id: 'k5', name: 'Cooking oil 3 L', price: 980 },
  { id: 'k6', name: 'Sugar 1 kg', price: 140 },
  { id: 'k7', name: 'Pasta 500 g', price: 95 },
  { id: 'k8', name: 'Rice 5 kg', price: 640 },
]

const segments = [
  { id: 'lapsed', name: 'Not seen in 10+ days', match: (c: Customer) => ['12 days ago', '21 days ago'].includes(c.last), msg: 'We miss you! 10% off your next basket this week at MartCircle Megenagna.' },
  { id: 'gold', name: 'Gold members', match: (c: Customer) => c.tier === 'Gold', msg: 'Gold members: double points on coffee and oil until Sunday.' },
  { id: 'baby', name: 'Buys baby products', match: (c: Customer) => c.fav.some((f) => f.includes('Diapers') || f.includes('Baby')), msg: 'New: diapers in value packs, 15% off for loyalty members.' },
]

export function MartCirclePreview({ view = 'customers', onViewChange, interactive }: PreviewProps) {
  const [customers, setCustomers] = useState(initialCustomers)
  const [selected, setSelected] = useState('c1')
  const [tierFilter, setTierFilter] = useState('All')
  const [basket, setBasket] = useState<Record<string, number>>({ k1: 2, k3: 1 })
  const [buyer, setBuyer] = useState<string | null>('c2')
  const [done, setDone] = useState<string | null>(null)
  const [reminded, setReminded] = useState<string[]>([])
  const [segment, setSegment] = useState('lapsed')
  const [channel, setChannel] = useState('SMS')
  const [sentCampaigns, setSentCampaigns] = useState<{ seg: string; n: number; channel: string }[]>([])
  const [announce, setAnnounce] = useState('')

  const lines = Object.entries(basket).filter(([, q]) => q > 0).map(([id, q]) => ({ item: catalog.find((c) => c.id === id)!, q }))
  const total = lines.reduce((s, l) => s + l.item.price * l.q, 0)
  const earned = Math.floor(total / 20)
  const buyerC = customers.find((c) => c.id === buyer)

  const pay = (onCredit: boolean) => {
    if (buyer) {
      setCustomers((all) => all.map((c) => (c.id === buyer ? { ...c, points: c.points + earned, spend: c.spend + total, visits: c.visits + 1, last: 'Today', credit: onCredit ? c.credit + total : c.credit } : c)))
    }
    setDone(`${etb(total)} ${onCredit ? 'added to credit' : 'paid'}${buyerC ? ` · ${buyerC.name} earned ${earned} points` : ''}`)
    setAnnounce(`Sale complete. ${buyerC ? `${buyerC.name} earned ${earned} points.` : ''}`)
    setBasket({})
  }
  const settle = (id: string) => {
    setCustomers((all) => all.map((c) => (c.id === id ? { ...c, credit: 0 } : c)))
    const c = customers.find((x) => x.id === id)
    if (c) setAnnounce(`${c.name} paid ${etb(c.credit)}. Credit balance cleared.`)
  }
  const remind = (id: string) => {
    setReminded((r) => [...r, id])
    const c = customers.find((x) => x.id === id)
    if (c) setAnnounce(`Balance reminder sent to ${c.name} by SMS`)
  }
  const sendCampaign = () => {
    const seg = segments.find((s) => s.id === segment)!
    const n = customers.filter(seg.match).length
    setSentCampaigns((s) => [{ seg: seg.name, n, channel }, ...s])
    setAnnounce(`Offer sent to ${n} customers by ${channel}`)
  }

  const sel = customers.find((c) => c.id === selected)!
  const shown = customers.filter((c) => tierFilter === 'All' || c.tier === tierFilter)
  const owed = customers.filter((c) => c.credit > 0)
  const seg = segments.find((s) => s.id === segment)!
  const audience = customers.filter(seg.match)

  return (
    <AppShell brand="MartCircle" hue={HUE} views={martViews} active={view} onNav={onViewChange} interactive={interactive} user="LH" search="Search name or phone…" extraNav={[{ label: 'Products', icon: 'box' }, { label: 'Reports', icon: 'chart' }]}>
      <p className="sr-only" aria-live="polite">{announce}</p>

      {view === 'customers' && (
        <div className="grid h-full grid-cols-[1fr_300px] gap-4">
          <div className="flex min-h-0 flex-col">
            <PageTitle title="Customers" sub="MartCircle mini market · Megenagna · loyalty by phone number · demo data" actions={<Seg options={['All', 'Gold', 'Silver', 'New']} value={tierFilter} onChange={setTierFilter} interactive={interactive} />} />
            <div className="mb-3 grid grid-cols-3 gap-3">
              <Kpi label="Loyalty members" value="1,284" delta={6} />
              <Kpi label="Repeat customers" value="68%" delta={4} />
              <Kpi label="Credit outstanding" value={etb(customers.reduce((s, c) => s + c.credit, 0))} />
            </div>
            <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-fg/[0.09]">
              <table className="w-full text-left text-[12.5px]">
                <thead className="bg-fg/[0.03] text-[11px] uppercase tracking-wide text-fg/62">
                  <tr>{['Customer', 'Tier', 'Points', 'Spend', 'Last visit'].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {shown.map((c) => (
                    <tr key={c.id} className={cn('border-t border-fg/[0.07]', c.id === selected && 'bg-fg/[0.03]')}>
                      <td className="px-4 py-2">
                        <button type="button" tabIndex={interactive ? 0 : -1} onClick={() => setSelected(c.id)} className="flex items-center gap-2.5 text-left">
                          <Avatar name={c.name} color={c.color} />
                          <span><span className="block text-fg/90">{c.name}</span><span className="block text-[11px] text-fg/62">{c.phone}</span></span>
                        </button>
                      </td>
                      <td className="px-4"><Status tone={tierTone[c.tier]}>{c.tier}</Status></td>
                      <td className="px-4 tabular-nums text-fg/82">{c.points.toLocaleString('en-US')}</td>
                      <td className="px-4 tabular-nums text-fg/82">{etb(c.spend)}</td>
                      <td className={cn('px-4', c.last.includes('days ago') && parseInt(c.last) >= 10 ? 'text-[#8a5208]' : 'text-fg/78')}>{c.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Panel title="Customer profile">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full text-[13px] font-semibold text-white" style={{ background: sel.color }}>{sel.name.split(' ').map((n) => n[0]).join('')}</span>
              <div><p className="text-[14px] font-semibold">{sel.name}</p><p className="text-[11.5px] text-fg/64">{sel.phone}</p></div>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-2 text-[12px]">
              {[['Points', sel.points.toLocaleString('en-US')], ['Visits', String(sel.visits)], ['Avg basket', etb(sel.spend / sel.visits)], ['Credit', etb(sel.credit)]].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-fg/[0.04] px-3 py-2"><dt className="text-[11px] text-fg/64">{k}</dt><dd className="font-semibold tabular-nums">{v}</dd></div>
              ))}
            </dl>
            <p className="mb-1.5 mt-4 text-[11.5px] text-fg/66">Usually buys</p>
            <div className="flex flex-wrap gap-1.5">{sel.fav.map((f) => <span key={f} className="rounded-md bg-fg/[0.05] px-2 py-1 text-[11.5px] text-fg/80">{f}</span>)}</div>
            <div className="mt-4"><Btn hue={HUE} interactive={interactive} onClick={() => { setBuyer(sel.id); setDone(null); onViewChange?.('checkout') }}><Icon name="cart" size={13} /> Start sale for {sel.name.split(' ')[0]}</Btn></div>
          </Panel>
        </div>
      )}

      {view === 'checkout' && (
        <div className="grid h-full grid-cols-[1fr_300px] gap-4">
          <div className="flex min-h-0 flex-col">
            <PageTitle title="Checkout" sub="Scan items, then attach the customer by phone number to earn points" />
            <div className="grid grid-cols-4 content-start gap-2.5">
              {catalog.map((k) => (
                <button key={k.id} type="button" tabIndex={interactive ? 0 : -1} onClick={() => { setDone(null); setBasket((b) => ({ ...b, [k.id]: (b[k.id] ?? 0) + 1 })) }} className="rounded-xl border border-fg/[0.09] bg-white p-3 text-left transition hover:border-[color:var(--hue)]">
                  <p className="text-[12.5px] font-medium text-fg/90">{k.name}</p>
                  <p className="mt-1 text-[13px] font-semibold tabular-nums">{etb(k.price)}</p>
                </button>
              ))}
            </div>
            <p className="mb-2 mt-5 text-[11.5px] text-fg/66">Customer</p>
            <div className="flex flex-wrap gap-2">
              {customers.slice(0, 5).map((c) => (
                <button key={c.id} type="button" tabIndex={interactive ? 0 : -1} onClick={() => setBuyer(c.id)} className={cn('flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[12px] transition', buyer === c.id ? 'border-[color:var(--hue)] bg-fg/[0.04]' : 'border-fg/[0.1] hover:bg-fg/[0.04]')}>
                  <Avatar name={c.name} color={c.color} /> {c.name.split(' ')[0]}
                </button>
              ))}
              <button type="button" tabIndex={interactive ? 0 : -1} onClick={() => setBuyer(null)} className={cn('rounded-lg border px-2.5 py-1.5 text-[12px]', buyer === null ? 'border-[color:var(--hue)] bg-fg/[0.04]' : 'border-fg/[0.1]')}>Walk-in</button>
            </div>
          </div>
          <Panel title="Basket" className="flex flex-col">
            {done ? (
              <div className="py-6 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#0d8050] text-white"><Icon name="check" size={24} /></span>
                <p className="mt-3 text-[13px] font-semibold">{done}</p>
                <p className="mt-1 text-[12px] text-fg/66">Receipt sent by SMS.</p>
              </div>
            ) : lines.length === 0 ? (
              <p className="py-8 text-center text-[12px] text-fg/62">Scan or tap items to add them.</p>
            ) : (
              <>
                <ul className="flex flex-col gap-2">
                  {lines.map(({ item, q }) => (
                    <li key={item.id} className="flex justify-between text-[12px]"><span className="text-fg/86">{q} × {item.name}</span><span className="tabular-nums">{etb(item.price * q)}</span></li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-fg/[0.08] pt-3 text-[14px] font-semibold"><span>Total</span><span className="tabular-nums">{etb(total)}</span></div>
                {buyerC && (
                  <div className="mt-3 rounded-lg bg-fg/[0.04] px-3 py-2 text-[11.5px] text-fg/76">
                    <p>{buyerC.name} · {buyerC.tier} · earns <span className="font-semibold">{earned} points</span></p>
                    <p className="mt-0.5">Credit: {etb(buyerC.credit)} of {etb(buyerC.limit)} used</p>
                  </div>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  <Btn hue={HUE} interactive={interactive} onClick={() => pay(false)}>Cash / Telebirr</Btn>
                  {buyerC && buyerC.credit + total <= buyerC.limit && <Btn ghost interactive={interactive} onClick={() => pay(true)}>Put on credit</Btn>}
                </div>
                {buyerC && buyerC.credit + total > buyerC.limit && <p className="mt-2 text-[11.5px] text-[#a82727]">Over credit limit: cash or Telebirr only.</p>}
              </>
            )}
          </Panel>
        </div>
      )}

      {view === 'credit' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Credit accounts" sub="Regular customers can buy on credit up to a limit; the shop sees who owes what at a glance" />
          <div className="grid grid-cols-2 gap-3">
            {owed.map((c) => {
              const over = c.credit > c.limit
              return (
                <Panel key={c.id}>
                  <div className="flex items-center gap-2.5">
                    <Avatar name={c.name} color={c.color} />
                    <div><p className="text-[13px] font-medium text-fg/90">{c.name}</p><p className="text-[11px] text-fg/62">{c.phone}</p></div>
                    <span className="ml-auto">{over ? <Status tone="red">Over limit</Status> : <Status tone="amber">Owes</Status>}</span>
                  </div>
                  <p className="mt-3 text-[22px] font-semibold tabular-nums">{etb(c.credit)} <span className="text-[12px] font-normal text-fg/62">of {etb(c.limit)} limit</span></p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-fg/[0.07]"><div className="h-full rounded-full" style={{ width: `${Math.min(100, (c.credit / c.limit) * 100)}%`, background: over ? '#c62f2f' : HUE }} /></div>
                  <div className="mt-3 flex gap-2">
                    <Btn hue={HUE} interactive={interactive} onClick={() => settle(c.id)}><Icon name="check" size={12} /> Record payment</Btn>
                    <Btn ghost interactive={interactive} onClick={() => remind(c.id)}><Icon name={reminded.includes(c.id) ? 'check' : 'message'} size={12} /> {reminded.includes(c.id) ? 'Reminder sent' : 'SMS reminder'}</Btn>
                  </div>
                </Panel>
              )
            })}
            {owed.length === 0 && <p className="col-span-2 rounded-xl border border-dashed border-fg/[0.14] py-10 text-center text-[12px] text-fg/62">No open credit. Every account is settled.</p>}
          </div>
        </div>
      )}

      {view === 'campaigns' && (
        <div className="grid h-full grid-cols-[1fr_320px] gap-4">
          <div className="flex min-h-0 flex-col">
            <PageTitle title="Offers & messages" sub="Pick a customer group, check the message and send it by SMS or Telegram" />
            <p className="mb-2 text-[11.5px] text-fg/66">Customer group</p>
            <div className="grid grid-cols-3 gap-2.5">
              {segments.map((s) => (
                <button key={s.id} type="button" tabIndex={interactive ? 0 : -1} onClick={() => setSegment(s.id)} className={cn('rounded-xl border p-3 text-left transition', segment === s.id ? 'border-[color:var(--hue)] bg-fg/[0.03]' : 'border-fg/[0.1] hover:bg-fg/[0.03]')}>
                  <p className="text-[12.5px] font-medium">{s.name}</p>
                  <p className="mt-1 text-[18px] font-semibold tabular-nums">{customers.filter(s.match).length}</p>
                  <p className="text-[11px] text-fg/62">customers in the demo</p>
                </button>
              ))}
            </div>
            <p className="mb-2 mt-4 text-[11.5px] text-fg/66">Message</p>
            <div className="rounded-xl border border-fg/[0.1] bg-white p-3 text-[12.5px] text-fg/86">{seg.msg}</div>
            <div className="mt-3 flex items-center gap-3">
              <Seg options={['SMS', 'Telegram']} value={channel} onChange={setChannel} interactive={interactive} />
              <Btn hue={HUE} interactive={interactive} onClick={sendCampaign}><Icon name="send" size={13} /> Send to {audience.length}</Btn>
            </div>
            <p className="mt-2 text-[11.5px] text-fg/62">To: {audience.map((c) => c.name).join(', ')}</p>
          </div>
          <Panel title="Sent">
            <ul>
              {sentCampaigns.map((s, i) => (
                <li key={i} className="flex items-center gap-2 border-t border-fg/[0.08] py-2 text-[12px] first:border-0">
                  <Icon name="send" size={13} className="text-fg/60" />
                  <span className="text-fg/86">{s.seg}</span>
                  <span className="ml-auto text-fg/64">{s.n} · {s.channel}</span>
                </li>
              ))}
              <li className="flex items-center gap-2 border-t border-fg/[0.08] py-2 text-[12px] first:border-0">
                <Icon name="send" size={13} className="text-fg/60" />
                <span className="text-fg/86">Weekend fruit offer</span>
                <span className="ml-auto text-fg/64">412 · SMS · 9% came in</span>
              </li>
            </ul>
          </Panel>
        </div>
      )}
    </AppShell>
  )
}
