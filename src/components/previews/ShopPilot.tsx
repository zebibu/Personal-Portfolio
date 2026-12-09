import { useState } from 'react'
import { AreaChart } from '@/components/charts/Charts'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Avatar, Btn, Kpi, PageTitle, Panel, Seg, Status, eur, type PreviewProps, type View } from './kit'

const HUE = '#4338ca'
const WA = '#15803d'
const TG = '#0369a1'

export const shopViews: View[] = [
  { id: 'inbox', label: 'Inbox', icon: 'message' },
  { id: 'orders', label: 'Orders', icon: 'cart' },
  { id: 'automations', label: 'Automations', icon: 'bolt' },
  { id: 'insights', label: 'AI insights', icon: 'sparkle' },
]

type Channel = 'WhatsApp' | 'Telegram'
type Msg = { from: 'customer' | 'ai' | 'staff'; text: string; time: string }
type Chat = { id: string; name: string; channel: Channel; unread: number; msgs: Msg[]; suggestion: string; order?: { item: string; qty: number; price: number } }

const initialChats: Chat[] = [
  {
    id: 'c1',
    name: 'Giulia Benedetti',
    channel: 'WhatsApp',
    unread: 2,
    msgs: [
      { from: 'customer', text: 'Hi! Do you have the linen shirt in M, white?', time: '10:02' },
      { from: 'ai', text: 'Hi Giulia! Yes, the white linen shirt is in stock in M (4 left). It is €39.90.', time: '10:02' },
      { from: 'customer', text: 'Great, can I get it delivered to Brescia by Friday?', time: '10:04' },
    ],
    suggestion: 'Yes. Orders placed before 16:00 today are delivered in Brescia on Thursday, and delivery is free over €35. Shall I reserve one for you and send a payment link?',
    order: { item: 'Linen shirt · white · M', qty: 1, price: 39.9 },
  },
  {
    id: 'c2',
    name: 'Omar Haile',
    channel: 'Telegram',
    unread: 1,
    msgs: [{ from: 'customer', text: 'Where is my order #1187?', time: '09:51' }],
    suggestion: 'Hi Omar, order #1187 left our warehouse yesterday and is out for delivery today with tracking BRT 5520 9913. You will get a message when it is 30 minutes away.',
  },
  {
    id: 'c3',
    name: 'Laura Pozzi',
    channel: 'WhatsApp',
    unread: 0,
    msgs: [
      { from: 'customer', text: 'Can I return the sneakers? They are a bit small', time: 'Yesterday' },
      { from: 'ai', text: 'Of course. Returns are free within 30 days. Here is your return label: shop.example/r/8823', time: 'Yesterday' },
    ],
    suggestion: 'Would you like us to send size 39 instead? It is in stock and we can swap it when the courier collects the return.',
  },
  {
    id: 'c4',
    name: 'Kevin Mutua',
    channel: 'Telegram',
    unread: 0,
    msgs: [{ from: 'customer', text: 'Do you ship to Milan?', time: 'Mon' }],
    suggestion: 'Yes, we ship all over Italy. Milan deliveries take 1–2 working days and cost €4.90, free over €35.',
  },
]

type Order = { id: string; who: string; channel: Channel | 'Website'; items: string; total: number; status: string }
const initialOrders: Order[] = [
  { id: '#1192', who: 'Sara Bellini', channel: 'WhatsApp', items: 'Denim jacket · S', total: 79.0, status: 'Paid' },
  { id: '#1191', who: 'Luca Gatti', channel: 'Website', items: 'Sneakers · 43, Socks ×2', total: 104.8, status: 'Packed' },
  { id: '#1190', who: 'Amina Yusuf', channel: 'Telegram', items: 'Linen trousers · M', total: 49.9, status: 'Shipped' },
  { id: '#1189', who: 'Paolo Riva', channel: 'WhatsApp', items: 'Wool scarf', total: 29.0, status: 'Awaiting payment' },
  { id: '#1187', who: 'Omar Haile', channel: 'Telegram', items: 'Hoodie · L', total: 59.0, status: 'Out for delivery' },
  { id: '#1186', who: 'Elena Fumagalli', channel: 'Website', items: 'Leather belt', total: 35.0, status: 'Delivered' },
]

const initialRules = [
  { id: 'r1', name: 'AI answers product & delivery questions', trigger: 'New WhatsApp or Telegram message', action: 'Reply from catalogue, stock & policies; hand over to staff if unsure', runs: 412, on: true, icon: 'sparkle' as const },
  { id: 'r2', name: 'Abandoned cart reminder', trigger: 'Cart idle for 2 hours', action: 'Send WhatsApp message with cart link', runs: 86, on: true, icon: 'cart' as const },
  { id: 'r3', name: 'Order status updates', trigger: 'Order paid · shipped · out for delivery', action: 'Notify customer on the channel they ordered from', runs: 233, on: true, icon: 'truck' as const },
  { id: 'r4', name: 'Low stock alert to owner', trigger: 'Stock below reorder point', action: 'Message the owner in the Telegram staff bot', runs: 14, on: true, icon: 'alert' as const },
  { id: 'r5', name: 'Daily sales summary', trigger: 'Every day at 20:00', action: 'Send revenue, orders and top products to Telegram', runs: 31, on: false, icon: 'chart' as const },
  { id: 'r6', name: 'Review request', trigger: '3 days after delivery', action: 'Ask for a review on WhatsApp', runs: 58, on: false, icon: 'star' as const },
]

const statusTone = (s: string) => (s === 'Delivered' || s === 'Paid' ? 'green' : s === 'Awaiting payment' ? 'amber' : s === 'Shipped' || s === 'Out for delivery' ? 'blue' : 'violet')

function ChannelBadge({ channel }: { channel: Channel | 'Website' }) {
  const c = channel === 'WhatsApp' ? '#166534' : channel === 'Telegram' ? '#075985' : '#4b5161'
  return (
    <span className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10.5px] font-medium" style={{ background: `${c}1f`, color: c }}>
      <Icon name={channel === 'Telegram' ? 'send' : channel === 'WhatsApp' ? 'message' : 'globe'} size={10} /> {channel}
    </span>
  )
}

export function ShopPilotPreview({ view = 'inbox', onViewChange, interactive }: PreviewProps) {
  const [chats, setChats] = useState(initialChats)
  const [active, setActive] = useState('c1')
  const [orders, setOrders] = useState(initialOrders)
  const [rules, setRules] = useState(initialRules)
  const [filter, setFilter] = useState('All')
  const [ordered, setOrdered] = useState<Record<string, string>>({})
  const [announce, setAnnounce] = useState('')

  const chat = chats.find((c) => c.id === active)!
  const sendAi = () => {
    setChats((all) => all.map((c) => (c.id === active ? { ...c, unread: 0, msgs: [...c.msgs, { from: 'ai', text: c.suggestion, time: 'now' }], suggestion: '' } : c)))
    setAnnounce(`AI reply sent to ${chat.name} on ${chat.channel}`)
  }
  const createOrder = () => {
    if (!chat.order) return
    const id = `#${1193 + orders.length - initialOrders.length}`
    setOrders((o) => [{ id, who: chat.name, channel: chat.channel, items: chat.order!.item, total: chat.order!.price, status: 'Awaiting payment' }, ...o])
    setOrdered((o) => ({ ...o, [active]: id }))
    setChats((all) => all.map((c) => (c.id === active ? { ...c, order: undefined, msgs: [...c.msgs, { from: 'staff', text: `Order ${id} created. Pay securely here: pay.example/${id.slice(1)}`, time: 'now' }] } : c)))
    setAnnounce(`Order ${id} created from the chat and a payment link was sent`)
  }

  const shownOrders = orders.filter((o) => filter === 'All' || o.channel === filter)

  return (
    <AppShell brand="ShopPilot" hue={HUE} views={shopViews} active={view} onNav={onViewChange} interactive={interactive} user="NB" search="Search chats, orders, products…" extraNav={[{ label: 'Products', icon: 'box' }, { label: 'Customers', icon: 'users' }]}>
      <p className="sr-only" aria-live="polite">{announce}</p>

      {view === 'inbox' && (
        <div className="grid h-full grid-cols-[270px_1fr_250px] gap-4">
          <Panel className="flex flex-col p-2">
            <p className="px-2 pb-2 pt-1 text-[12px] font-medium text-fg/82">Conversations</p>
            {chats.map((c) => (
              <button key={c.id} type="button" tabIndex={interactive ? 0 : -1} onClick={() => setActive(c.id)} className={cn('flex items-start gap-2.5 rounded-lg px-2 py-2.5 text-left transition', active === c.id ? 'bg-fg/[0.06]' : 'hover:bg-fg/[0.03]')}>
                <Avatar name={c.name} color={c.channel === 'WhatsApp' ? WA : TG} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-[12.5px] font-medium">{c.name}</p>
                    {c.unread > 0 && <span className="ml-auto grid size-4 place-items-center rounded-full text-[9.5px] font-semibold text-white" style={{ background: HUE }}>{c.unread}</span>}
                  </div>
                  <p className="truncate text-[11.5px] text-fg/62">{c.msgs[c.msgs.length - 1].text}</p>
                  <div className="mt-1"><ChannelBadge channel={c.channel} /></div>
                </div>
              </button>
            ))}
          </Panel>
          <Panel className="flex min-h-0 flex-col p-0">
            <div className="flex items-center gap-2.5 border-b border-fg/[0.08] px-4 py-3">
              <Avatar name={chat.name} color={chat.channel === 'WhatsApp' ? WA : TG} />
              <p className="text-[13px] font-medium">{chat.name}</p>
              <ChannelBadge channel={chat.channel} />
              <span className="ml-auto flex items-center gap-1.5 text-[11px] text-fg/62"><span className="size-1.5 rounded-full bg-[#16a34a]" /> AI assistant on</span>
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-hidden bg-[#f8fafc] p-4">
              {chat.msgs.map((m, i) => (
                <div key={i} className={cn('max-w-[78%] rounded-2xl px-3.5 py-2 text-[12.5px] leading-snug', m.from === 'customer' ? 'self-start rounded-bl-md border border-fg/[0.08] bg-white' : 'self-end rounded-br-md text-white')} style={m.from !== 'customer' ? { background: m.from === 'ai' ? HUE : '#334155' } : undefined}>
                  {m.from === 'ai' && <span className="mb-0.5 flex items-center gap-1 text-[10px] uppercase tracking-wider text-white/90"><Icon name="sparkle" size={10} /> AI reply</span>}
                  {m.text}
                  <span className={cn('mt-1 block text-right text-[10px]', m.from === 'customer' ? 'text-fg/62' : 'text-white/85')}>{m.time}</span>
                </div>
              ))}
            </div>
            {chat.suggestion && (
              <div className="border-t border-fg/[0.08] p-3">
                <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium" style={{ color: HUE }}><Icon name="sparkle" size={12} /> Suggested reply · from catalogue, stock and delivery rules</p>
                <p className="rounded-lg border border-dashed border-fg/[0.15] bg-white p-2.5 text-[12px] text-fg/80">{chat.suggestion}</p>
                <div className="mt-2 flex gap-2">
                  <Btn hue={HUE} interactive={interactive} onClick={sendAi}><Icon name="send" size={12} /> Send reply</Btn>
                  <Btn ghost interactive={interactive}>Edit</Btn>
                </div>
              </div>
            )}
          </Panel>
          <div className="flex flex-col gap-3">
            <Panel title="Customer">
              <p className="text-[13px] font-medium">{chat.name}</p>
              <p className="text-[11.5px] text-fg/62">3 past orders · {eur(186)} spent</p>
              <p className="mt-2 text-[11.5px] text-fg/62">Prefers {chat.channel} · Brescia</p>
            </Panel>
            <Panel title="Detected intent">
              {chat.order ? (
                <>
                  <Status tone="violet">Wants to buy</Status>
                  <p className="mt-2 text-[12px] text-fg/86">{chat.order.item}</p>
                  <p className="text-[12px] tabular-nums text-fg/66">{chat.order.qty} × €{chat.order.price.toFixed(2)}</p>
                  <div className="mt-3"><Btn hue={HUE} interactive={interactive} onClick={createOrder}><Icon name="cart" size={12} /> Create order & pay link</Btn></div>
                </>
              ) : ordered[chat.id] ? (
                <>
                  <Status tone="green">Order {ordered[chat.id]} created</Status>
                  <p className="mt-2 text-[11.5px] text-fg/62">Payment link sent · waiting for payment</p>
                </>
              ) : (
                <Status tone="gray">{chat.id === 'c2' ? 'Order status' : chat.id === 'c3' ? 'Return' : 'Question'}</Status>
              )}
            </Panel>
          </div>
        </div>
      )}

      {view === 'orders' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Orders" sub="Orders from the website, WhatsApp and Telegram in one list" actions={<Seg options={['All', 'Website', 'WhatsApp', 'Telegram']} value={filter} onChange={setFilter} interactive={interactive} />} />
          <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-fg/[0.09]">
            <table className="w-full text-left text-[12.5px]">
              <thead className="bg-fg/[0.03] text-[11px] uppercase tracking-wide text-fg/62">
                <tr>{['Order', 'Customer', 'Channel', 'Items', 'Total', 'Status'].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h}</th>)}</tr>
              </thead>
              <tbody>
                {shownOrders.map((o) => (
                  <tr key={o.id} className="border-t border-fg/[0.07]">
                    <td className="px-4 py-3 font-mono text-[11.5px]">{o.id}</td>
                    <td className="px-4 text-fg/86">{o.who}</td>
                    <td className="px-4"><ChannelBadge channel={o.channel} /></td>
                    <td className="px-4 text-fg/70">{o.items}</td>
                    <td className="px-4 tabular-nums">€{o.total.toFixed(2)}</td>
                    <td className="px-4"><Status tone={statusTone(o.status)}>{o.status}</Status></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {view === 'automations' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Automations" sub="Rules that run on their own · connected: WhatsApp Business, Telegram bot, payments" actions={<Btn hue={HUE} interactive={interactive}><Icon name="plus" size={13} /> New rule</Btn>} />
          <div className="grid min-h-0 flex-1 grid-cols-2 content-start gap-3">
            {rules.map((r) => (
              <Panel key={r.id} className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg" style={{ background: `${HUE}17`, color: HUE }}><Icon name={r.icon} size={16} /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium">{r.name}</p>
                  <p className="mt-1 text-[11.5px] text-fg/64"><span className="font-medium text-fg/78">When:</span> {r.trigger}</p>
                  <p className="text-[11.5px] text-fg/64"><span className="font-medium text-fg/78">Then:</span> {r.action}</p>
                  <p className="mt-1.5 font-mono text-[10.5px] text-fg/60">{r.runs} runs this month</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={r.on}
                  aria-label={`${r.name}: ${r.on ? 'on' : 'off'}`}
                  tabIndex={interactive ? 0 : -1}
                  onClick={() => {
                    setRules((all) => all.map((x) => (x.id === r.id ? { ...x, on: !x.on } : x)))
                    setAnnounce(`${r.name} turned ${r.on ? 'off' : 'on'}`)
                  }}
                  className={cn('relative h-5 w-9 shrink-0 rounded-full transition', r.on ? '' : 'bg-fg/[0.15]')}
                  style={r.on ? { background: HUE } : undefined}
                >
                  <span className={cn('absolute top-0.5 size-4 rounded-full bg-white shadow transition-all', r.on ? 'left-[18px]' : 'left-0.5')} />
                </button>
              </Panel>
            ))}
          </div>
        </div>
      )}

      {view === 'insights' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="AI insights" sub="Last 30 days · demo data" />
          <div className="grid grid-cols-4 gap-3">
            <Kpi label="Revenue" value={eur(24380)} delta={14} />
            <Kpi label="Orders from chat" value="38%" delta={9} />
            <Kpi label="Questions answered by AI" value="81%" />
            <Kpi label="Avg. first reply" value="40 s" delta={-72} />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[1.3fr_1fr] gap-3">
            <Panel title="Revenue by day">
              <AreaChart data={[520, 610, 580, 700, 760, 690, 820, 910, 870, 960, 1040, 990, 1120, 1210]} color={HUE} height={200} width={560} labels={['1 Nov', '8 Nov', '15 Nov', '22 Nov', '30 Nov']} />
            </Panel>
            <Panel title="What the assistant noticed">
              <ul className="flex flex-col gap-3 text-[12.5px]">
                {[
                  ['sparkle', '23 customers asked for the linen shirt in XL this week. It has been out of stock for 9 days.'],
                  ['alert', 'White sneakers size 40 will run out in about 4 days at the current sales rate.'],
                  ['cart', 'Abandoned-cart messages on WhatsApp recovered €1,240 this month (17 orders).'],
                  ['send', 'Telegram orders are up 31%. Most come in between 20:00 and 23:00.'],
                ].map(([i, t]) => (
                  <li key={t} className="flex gap-2.5">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md" style={{ background: `${HUE}17`, color: HUE }}><Icon name={i as 'sparkle'} size={12} /></span>
                    <span className="text-fg/82">{t}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </div>
      )}
    </AppShell>
  )
}
