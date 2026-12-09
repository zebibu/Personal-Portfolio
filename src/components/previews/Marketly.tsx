import { useMemo, useState, type ReactNode } from 'react'
import { AreaChart } from '@/components/charts/Charts'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Kpi, PageTitle, Panel, Status, eur, type PreviewProps, type View } from './kit'

const HUE = '#3ecf8e'

export const marketlyViews: View[] = [
  { id: 'store', label: 'Storefront', icon: 'home' },
  { id: 'checkout', label: 'Checkout', icon: 'cart' },
  { id: 'admin', label: 'Admin', icon: 'chart' },
]

type Product = { id: number; name: string; cat: string; price: number; rating: number; reviews: number; art: ReactNode; bg: string; badge?: string }

/** Simple vector product illustrations — no stock photography required. */
const Art = {
  headphones: (
    <svg viewBox="0 0 120 120" className="h-[62%]" aria-hidden="true">
      <path d="M24 70V60a36 36 0 0 1 72 0v10" fill="none" stroke="#111" strokeWidth="8" strokeLinecap="round" />
      <rect x="16" y="64" width="22" height="36" rx="10" fill="#111" />
      <rect x="82" y="64" width="22" height="36" rx="10" fill="#111" />
      <rect x="22" y="70" width="10" height="24" rx="5" fill="#3a3a3a" />
      <rect x="88" y="70" width="10" height="24" rx="5" fill="#3a3a3a" />
    </svg>
  ),
  watch: (
    <svg viewBox="0 0 120 120" className="h-[66%]" aria-hidden="true">
      <rect x="44" y="8" width="32" height="28" rx="6" fill="#2a2a2a" />
      <rect x="44" y="84" width="32" height="28" rx="6" fill="#2a2a2a" />
      <rect x="32" y="30" width="56" height="60" rx="16" fill="#111" />
      <rect x="38" y="36" width="44" height="48" rx="11" fill="#1f3b2f" />
      <path d="M60 46v14l9 6" stroke="#3ecf8e" strokeWidth="4" strokeLinecap="round" fill="none" />
      <rect x="88" y="52" width="5" height="14" rx="2" fill="#333" />
    </svg>
  ),
  sneaker: (
    <svg viewBox="0 0 120 120" className="h-[52%]" aria-hidden="true">
      <path d="M12 78c0-14 6-30 14-34 6 8 18 12 28 10 14 10 30 14 44 16 8 1 12 6 12 12v6H12v-10Z" fill="#f4f4f4" />
      <path d="M12 86h98v8a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4v-8Z" fill="#111" />
      <path d="M40 58l6 8M50 56l6 9M60 58l5 9" stroke="#111" strokeWidth="3" strokeLinecap="round" />
      <path d="M70 74c12 2 26 2 36 0" stroke="#3ecf8e" strokeWidth="4" strokeLinecap="round" />
    </svg>
  ),
  bag: (
    <svg viewBox="0 0 120 120" className="h-[60%]" aria-hidden="true">
      <path d="M42 40v-8a18 18 0 0 1 36 0v8" fill="none" stroke="#5b3a22" strokeWidth="6" strokeLinecap="round" />
      <path d="M22 42h76l-6 62H28l-6-62Z" fill="#8a5a36" />
      <path d="M22 42h76l-2 14H24l-2-14Z" fill="#a06a42" />
      <rect x="54" y="60" width="12" height="8" rx="2" fill="#e2c08d" />
    </svg>
  ),
  lamp: (
    <svg viewBox="0 0 120 120" className="h-[66%]" aria-hidden="true">
      <path d="M38 14h44l14 36H24l14-36Z" fill="#f2efe8" />
      <rect x="57" y="50" width="6" height="50" fill="#222" />
      <ellipse cx="60" cy="104" rx="26" ry="6" fill="#222" />
      <ellipse cx="60" cy="52" rx="34" ry="4" fill="#fff6d6" opacity=".8" />
    </svg>
  ),
  bottle: (
    <svg viewBox="0 0 120 120" className="h-[70%]" aria-hidden="true">
      <rect x="50" y="6" width="20" height="12" rx="3" fill="#222" />
      <path d="M46 18h28v10c8 4 12 10 12 18v58a8 8 0 0 1-8 8H42a8 8 0 0 1-8-8V46c0-8 4-14 12-18V18Z" fill="#e8f0ec" />
      <rect x="34" y="54" width="52" height="30" fill="#3ecf8e" />
    </svg>
  ),
  camera: (
    <svg viewBox="0 0 120 120" className="h-[54%]" aria-hidden="true">
      <rect x="10" y="34" width="100" height="66" rx="10" fill="#1a1a1a" />
      <rect x="38" y="24" width="30" height="14" rx="4" fill="#1a1a1a" />
      <circle cx="60" cy="67" r="24" fill="#333" />
      <circle cx="60" cy="67" r="16" fill="#0d1f2b" />
      <circle cx="54" cy="61" r="4" fill="#5a7c96" />
      <rect x="88" y="42" width="12" height="6" rx="2" fill="#c33" />
    </svg>
  ),
  chair: (
    <svg viewBox="0 0 120 120" className="h-[66%]" aria-hidden="true">
      <path d="M34 14h52a6 6 0 0 1 6 6v40H28V20a6 6 0 0 1 6-6Z" fill="#d9c8b0" />
      <rect x="22" y="58" width="76" height="14" rx="5" fill="#c4b094" />
      <path d="M30 72l-6 38M90 72l6 38M42 72l-2 30M78 72l2 30" stroke="#5b4630" strokeWidth="5" strokeLinecap="round" />
    </svg>
  ),
}

const products: Product[] = [
  { id: 1, name: 'Studio Wireless Headphones', cat: 'Audio', price: 249, rating: 4.8, reviews: 1284, art: Art.headphones, bg: 'linear-gradient(160deg,#e9ece8,#cfd6d1)', badge: 'Bestseller' },
  { id: 2, name: 'Pulse Smartwatch S2', cat: 'Wearables', price: 189, rating: 4.6, reviews: 842, art: Art.watch, bg: 'linear-gradient(160deg,#dfe8e3,#c2d3c9)' },
  { id: 3, name: 'Aero Running Sneaker', cat: 'Apparel', price: 129, rating: 4.7, reviews: 2210, art: Art.sneaker, bg: 'linear-gradient(160deg,#ece9e4,#d8d2c8)', badge: 'New' },
  { id: 4, name: 'Heritage Leather Tote', cat: 'Apparel', price: 210, rating: 4.9, reviews: 318, art: Art.bag, bg: 'linear-gradient(160deg,#efe6dc,#ddcbb6)' },
  { id: 5, name: 'Nord Table Lamp', cat: 'Home', price: 89, rating: 4.5, reviews: 506, art: Art.lamp, bg: 'linear-gradient(160deg,#e6e4dd,#cfccc1)' },
  { id: 6, name: 'Insulated Steel Bottle', cat: 'Home', price: 34, rating: 4.8, reviews: 3940, art: Art.bottle, bg: 'linear-gradient(160deg,#e3ebe7,#c7d8cf)' },
  { id: 7, name: 'Mirrorless Camera X10', cat: 'Audio', price: 899, rating: 4.7, reviews: 192, art: Art.camera, bg: 'linear-gradient(160deg,#e4e6ea,#c9ced6)' },
  { id: 8, name: 'Oslo Lounge Chair', cat: 'Home', price: 349, rating: 4.6, reviews: 88, art: Art.chair, bg: 'linear-gradient(160deg,#ece7df,#d9cfbf)' },
]

const cats = ['All', 'Audio', 'Wearables', 'Apparel', 'Home']

function Stars({ value }: { value: number }) {
  return (
    <span className="flex items-center gap-0.5 text-[#f5b84b]" aria-label={`${value} out of 5`}>
      <Icon name="star" size={11} fill="currentColor" strokeWidth={0} />
      <span className="ml-0.5 text-[11px] tabular-nums text-neutral-600">{value}</span>
    </span>
  )
}

export function MarketlyPreview({ view = 'store', onViewChange, interactive }: PreviewProps) {
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc'>('featured')
  const [cart, setCart] = useState<Record<number, number>>({ 1: 1, 6: 2 })
  const [step, setStep] = useState(1)
  const t = interactive ? 0 : -1

  const list = useMemo(() => {
    const l = products.filter((p) => cat === 'All' || p.cat === cat)
    if (sort === 'price-asc') return [...l].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...l].sort((a, b) => b.price - a.price)
    return l
  }, [cat, sort])

  const lines = Object.entries(cart)
    .filter(([, q]) => q > 0)
    .map(([id, q]) => ({ p: products.find((p) => p.id === Number(id))!, q }))
  const count = lines.reduce((s, l) => s + l.q, 0)
  const subtotal = lines.reduce((s, l) => s + l.q * l.p.price, 0)
  const add = (id: number, d = 1) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + d) }))

  if (view === 'admin') {
    return (
      <AppShell brand="Marketly" hue={HUE} views={marketlyViews} active={view} onNav={onViewChange} interactive={interactive} user="MK" search="Search orders, products…">
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="Store performance" sub="Last 30 days · all channels" />
          <div className="grid grid-cols-4 gap-3">
            <Kpi label="Revenue" value="€184,320" delta={14.2} />
            <Kpi label="Orders" value="1,926" delta={9.8} />
            <Kpi label="Avg. order value" value="€95.70" delta={4.0} />
            <Kpi label="Conversion rate" value="3.4%" delta={0.6} />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-3 gap-3">
            <Panel title="Revenue" className="col-span-2">
              <AreaChart data={[4.2, 5.1, 4.8, 5.6, 6.2, 5.9, 6.8, 7.1, 6.6, 7.9, 8.4, 9.2]} compare={[4, 4.3, 4.5, 4.4, 5, 5.2, 5.4, 5.6, 5.8, 6.1, 6.3, 6.6]} color={HUE} height={190} width={640} labels={['1 Nov', '8 Nov', '15 Nov', '22 Nov', '30 Nov']} />
            </Panel>
            <Panel title="Conversion funnel">
              {[
                ['Sessions', 56420, 100],
                ['Product views', 31980, 57],
                ['Added to cart', 6120, 11],
                ['Checkout', 2810, 5],
                ['Purchased', 1926, 3.4],
              ].map(([l, v, p]) => (
                <div key={l as string} className="mb-3">
                  <div className="flex justify-between text-[12px]">
                    <span className="text-white/70">{l}</span>
                    <span className="tabular-nums text-white/90">{(v as number).toLocaleString('en-US')}</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-white/[0.05]">
                    <div className="h-full rounded-full" style={{ width: `${Math.max(p as number, 3)}%`, background: HUE, opacity: 0.35 + (p as number) / 160 }} />
                  </div>
                </div>
              ))}
            </Panel>
          </div>
          <Panel title="Recent orders">
            <table className="w-full text-left text-[12.5px]">
              <tbody>
                {[
                  ['#10482', 'Chiara L.', '2 items', 283, 'Paid'],
                  ['#10481', 'Matteo R.', '1 item', 899, 'Fulfilled'],
                  ['#10480', 'Anna V.', '3 items', 162, 'Paid'],
                ].map(([id, c, i, v, s]) => (
                  <tr key={id as string} className="border-t border-white/[0.05] first:border-0">
                    <td className="py-2 font-mono text-[11.5px] text-white/55">{id}</td>
                    <td className="py-2 text-white/85">{c}</td>
                    <td className="py-2 text-white/50">{i}</td>
                    <td className="py-2 tabular-nums">{eur(v as number)}</td>
                    <td className="py-2 text-right"><Status tone={s === 'Paid' ? 'blue' : 'green'}>{s}</Status></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </div>
      </AppShell>
    )
  }

  return (
    <div className="flex h-full w-full flex-col bg-[#f7f7f5] text-[13px] text-neutral-900">
      <div className="flex h-16 shrink-0 items-center gap-8 border-b border-black/[0.06] bg-white px-8">
        <button type="button" tabIndex={t} onClick={() => onViewChange?.('store')} className="flex items-center gap-2 text-[17px] font-bold tracking-tight">
          <span className="grid size-7 place-items-center rounded-lg bg-neutral-900 text-[13px] text-[#3ecf8e]">M</span>
          Marketly
        </button>
        <nav className="flex gap-6 text-[13px] text-neutral-500" aria-label="Store categories">
          {['New in', 'Audio', 'Home', 'Apparel', 'Sale'].map((n) => <span key={n} className={n === 'Sale' ? 'text-[#e5484d]' : ''}>{n}</span>)}
        </nav>
        <div className="ml-auto flex h-9 w-[260px] items-center gap-2 rounded-full bg-neutral-100 px-4 text-neutral-500">
          <Icon name="search" size={14} /> <span className="text-[12.5px]">Search products</span>
        </div>
        <button type="button" tabIndex={t} onClick={() => onViewChange?.('checkout')} className="relative grid size-9 place-items-center rounded-full hover:bg-neutral-100" aria-label={`Cart, ${count} items`}>
          <Icon name="cart" size={18} />
          {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid size-4.5 place-items-center rounded-full bg-neutral-900 text-[10px] font-semibold text-white">{count}</span>}
        </button>
        <Icon name="user" size={18} />
      </div>

      {view === 'store' && (
        <div className="min-h-0 flex-1 overflow-hidden px-8 py-6">
          <div className="mb-6 flex items-center justify-between overflow-hidden rounded-2xl bg-neutral-900 px-8 py-6 text-white">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3ecf8e]">Winter collection</p>
              <p className="mt-2 text-[26px] font-semibold leading-tight tracking-tight">Designed to last.<br />Free delivery over €50.</p>
            </div>
            <span className="rounded-full bg-white px-5 py-2.5 text-[12.5px] font-medium text-neutral-900">Shop the edit</span>
          </div>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex gap-2" role="tablist" aria-label="Filter by category">
              {cats.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={cat === c}
                  tabIndex={t}
                  onClick={() => setCat(c)}
                  className={cn('rounded-full px-3.5 py-1.5 text-[12.5px] transition', cat === c ? 'bg-neutral-900 text-white' : 'bg-white text-neutral-600 ring-1 ring-black/[0.06] hover:ring-black/20')}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-[12px] text-neutral-500">
              Sort
              <select tabIndex={t} value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="rounded-lg bg-white px-2 py-1.5 text-neutral-800 ring-1 ring-black/[0.08]">
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </label>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {list.map((p) => (
              <article key={p.id} className="group">
                <div className="relative grid aspect-[4/3.3] place-items-center overflow-hidden rounded-xl transition-transform duration-500 group-hover:scale-[1.015]" style={{ background: p.bg }}>
                  {p.art}
                  {p.badge && <span className="absolute left-2.5 top-2.5 rounded-full bg-white px-2 py-0.5 text-[10.5px] font-medium">{p.badge}</span>}
                  <button
                    type="button"
                    tabIndex={t}
                    onClick={() => add(p.id)}
                    className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-full bg-neutral-900 px-3 py-1.5 text-[11.5px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 focus-visible:opacity-100"
                    aria-label={`Add ${p.name} to cart`}
                  >
                    <Icon name="plus" size={12} /> Add
                  </button>
                </div>
                <div className="mt-2.5 flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[13px] font-medium leading-snug">{p.name}</p>
                    <div className="mt-1 flex items-center gap-2"><Stars value={p.rating} /><span className="text-[11px] text-neutral-500">({p.reviews.toLocaleString('en-US')})</span></div>
                  </div>
                  <p className="text-[13.5px] font-semibold tabular-nums">€{p.price}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {view === 'checkout' && (
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_380px] gap-8 px-12 py-8">
          <div>
            <ol className="mb-6 flex items-center gap-3 text-[12.5px]">
              {['Contact', 'Shipping', 'Payment'].map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <button
                    type="button"
                    tabIndex={t}
                    onClick={() => setStep(i + 1)}
                    className={cn('flex items-center gap-2', step >= i + 1 ? 'text-neutral-900' : 'text-neutral-500')}
                  >
                    <span className={cn('grid size-6 place-items-center rounded-full text-[11px] font-semibold', step > i + 1 ? 'bg-[#3ecf8e] text-neutral-900' : step === i + 1 ? 'bg-neutral-900 text-white' : 'bg-neutral-200')}>
                      {step > i + 1 ? '✓' : i + 1}
                    </span>
                    {s}
                  </button>
                  {i < 2 && <span className="h-px w-10 bg-neutral-300" />}
                </li>
              ))}
            </ol>
            <div className="rounded-2xl bg-white p-6 ring-1 ring-black/[0.05]">
              {step === 1 && (
                <>
                  <p className="text-[16px] font-semibold">Contact information</p>
                  <p className="mt-1 text-[12px] text-neutral-500">Checkout as a guest — no account needed.</p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {[['Email', 'chiara.lombardi@example.com', 2], ['First name', 'Chiara', 1], ['Last name', 'Lombardi', 1], ['Phone (optional)', '+39 333 000 0000', 2]].map(([l, v, span]) => (
                      <div key={l as string} className={span === 2 ? 'col-span-2' : ''}>
                        <p className="mb-1 text-[11.5px] text-neutral-500">{l}</p>
                        <div className="rounded-lg px-3 py-2.5 text-[13px] ring-1 ring-black/[0.1]">{v}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}
              {step === 2 && (
                <>
                  <p className="text-[16px] font-semibold">Shipping</p>
                  <div className="mt-5 flex flex-col gap-3">
                    {[['Standard delivery', '3–5 working days', 'Free'], ['Express delivery', 'Next working day', '€9.90']].map(([n, d, p], i) => (
                      <div key={n} className={cn('flex items-center gap-3 rounded-xl p-4 ring-1', i === 0 ? 'ring-neutral-900' : 'ring-black/[0.1]')}>
                        <span className={cn('size-4 rounded-full ring-1 ring-neutral-400', i === 0 && 'border-4 border-neutral-900 ring-0')} />
                        <div>
                          <p className="text-[13px] font-medium">{n}</p>
                          <p className="text-[11.5px] text-neutral-500">{d}</p>
                        </div>
                        <span className="ml-auto text-[13px] font-medium">{p}</span>
                      </div>
                    ))}
                    <div className="rounded-lg px-3 py-2.5 text-[13px] ring-1 ring-black/[0.1]">Via dei Musei 12, 25121 Brescia BS, Italy</div>
                  </div>
                </>
              )}
              {step === 3 && (
                <>
                  <p className="text-[16px] font-semibold">Payment</p>
                  <p className="mt-1 text-[12px] text-neutral-500">Payments are processed securely. This is a demo — no real payment is taken.</p>
                  <div className="mt-5 rounded-xl p-4 ring-1 ring-black/[0.1]">
                    <p className="mb-1 text-[11.5px] text-neutral-500">Card number</p>
                    <p className="font-mono text-[13px] tracking-wider">4242 4242 4242 4242</p>
                    <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-[13px]"><span>12 / 28</span><span>•••</span></div>
                  </div>
                </>
              )}
              <button
                type="button"
                tabIndex={t}
                onClick={() => setStep((s) => Math.min(3, s + 1))}
                className="mt-6 w-full rounded-full bg-neutral-900 py-3 text-[13px] font-medium text-white transition hover:bg-neutral-700"
              >
                {step < 3 ? 'Continue' : `Pay €${subtotal.toFixed(2)}`}
              </button>
            </div>
          </div>
          <aside className="h-fit rounded-2xl bg-white p-6 ring-1 ring-black/[0.05]">
            <p className="text-[14px] font-semibold">Order summary</p>
            <ul className="mt-4 flex flex-col gap-4">
              {lines.length === 0 && <li className="text-[12.5px] text-neutral-500">Your cart is empty.</li>}
              {lines.map(({ p, q }) => (
                <li key={p.id} className="flex items-center gap-3">
                  <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-lg" style={{ background: p.bg }}>{p.art}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12.5px] font-medium">{p.name}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <button type="button" tabIndex={t} onClick={() => add(p.id, -1)} className="grid size-5 place-items-center rounded ring-1 ring-black/10" aria-label={`Decrease ${p.name}`}><Icon name="minus" size={10} /></button>
                      <span className="w-4 text-center text-[12px] tabular-nums">{q}</span>
                      <button type="button" tabIndex={t} onClick={() => add(p.id)} className="grid size-5 place-items-center rounded ring-1 ring-black/10" aria-label={`Increase ${p.name}`}><Icon name="plus" size={10} /></button>
                    </div>
                  </div>
                  <span className="text-[12.5px] font-medium tabular-nums">€{(p.price * q).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-5 space-y-2 border-t border-black/[0.06] pt-4 text-[12.5px]">
              <div className="flex justify-between"><dt className="text-neutral-500">Subtotal</dt><dd className="tabular-nums">€{subtotal.toFixed(2)}</dd></div>
              <div className="flex justify-between"><dt className="text-neutral-500">Shipping</dt><dd>Free</dd></div>
              <div className="flex justify-between text-[14px] font-semibold"><dt>Total</dt><dd className="tabular-nums">€{subtotal.toFixed(2)}</dd></div>
            </dl>
            <p className="mt-4 flex items-center gap-2 text-[11.5px] text-neutral-500"><Icon name="truck" size={13} /> Arrives Thu 12 – Mon 16 Dec · 30-day returns</p>
          </aside>
        </div>
      )}
    </div>
  )
}

