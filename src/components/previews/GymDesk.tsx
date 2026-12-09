import { useState } from 'react'
import { BarChart } from '@/components/charts/Charts'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Avatar, Btn, Kpi, PageTitle, Panel, Seg, Status, eur, type PreviewProps, type View } from './kit'

const HUE = '#0f766e'

export const gymViews: View[] = [
  { id: 'overview', label: 'Overview', icon: 'home' },
  { id: 'members', label: 'Members', icon: 'users' },
  { id: 'checkin', label: 'Check-in', icon: 'qr' },
  { id: 'register', label: 'New member', icon: 'plus' },
]

type Plan = { id: string; name: string; days: number; price: number }
const plans: Plan[] = [
  { id: 'm1', name: 'Monthly', days: 30, price: 45 },
  { id: 'm3', name: 'Quarterly', days: 90, price: 120 },
  { id: 'm12', name: 'Annual', days: 365, price: 390 },
  { id: 'cls', name: '10 classes', days: 60, price: 80 },
]

type Member = { id: string; name: string; plan: string; phone: string; daysLeft: number; visits: number; color: string }

const initialMembers: Member[] = [
  { id: 'G-1042', name: 'Martina Bassi', plan: 'Annual', phone: '+39 333 410 2201', daysLeft: 212, visits: 96, color: '#0f766e' },
  { id: 'G-1043', name: 'Davide Rinaldi', plan: 'Monthly', phone: '+39 347 118 9032', daysLeft: 3, visits: 11, color: '#2c49d8' },
  { id: 'G-1044', name: 'Sofia Marchetti', plan: 'Quarterly', phone: '+39 320 556 7781', daysLeft: 41, visits: 27, color: '#6236d8' },
  { id: 'G-1045', name: 'Alessio Fontana', plan: 'Monthly', phone: '+39 339 902 4410', daysLeft: -4, visits: 8, color: '#b45309' },
  { id: 'G-1046', name: 'Chiara Lombardi', plan: '10 classes', phone: '+39 345 771 2290', daysLeft: 6, visits: 7, color: '#be185d' },
  { id: 'G-1047', name: 'Matteo Galli', plan: 'Annual', phone: '+39 328 330 6614', daysLeft: 1, visits: 143, color: '#0a6e45' },
  { id: 'G-1048', name: 'Elisa Moretti', plan: 'Quarterly', phone: '+39 331 245 8820', daysLeft: -19, visits: 30, color: '#a82727' },
  { id: 'G-1049', name: 'Nicola Ferri', plan: 'Monthly', phone: '+39 349 664 1037', daysLeft: 18, visits: 14, color: '#5b6271' },
]

const status = (d: number) => (d < 0 ? 'expired' : d <= 7 ? 'expiring' : 'active')
const statusTone = { active: 'green', expiring: 'amber', expired: 'red' } as const
const statusLabel = { active: 'Active', expiring: 'Expiring', expired: 'Expired' }
const left = (d: number) => (d < 0 ? `Expired ${-d}d ago` : d === 0 ? 'Expires today' : d === 1 ? '1 day left' : `${d} days left`)

export function GymDeskPreview({ view = 'overview', onViewChange, interactive }: PreviewProps) {
  const [members, setMembers] = useState(initialMembers)
  const [reminded, setReminded] = useState<string[]>([])
  const [filter, setFilter] = useState('All')
  const [scanned, setScanned] = useState<string | null>('G-1043')
  const [log, setLog] = useState([
    { name: 'Martina Bassi', time: '07:12', ok: true },
    { name: 'Matteo Galli', time: '07:40', ok: true },
    { name: 'Elisa Moretti', time: '08:05', ok: false },
  ])
  const [form, setForm] = useState({ name: '', phone: '', plan: 'm1', pay: 'Card' })
  const [created, setCreated] = useState<Member | null>(null)
  const [announce, setAnnounce] = useState('')

  const renew = (id: string) => {
    setMembers((all) =>
      all.map((m) => {
        if (m.id !== id) return m
        const plan = plans.find((p) => p.name === m.plan) ?? plans[0]
        return { ...m, daysLeft: Math.max(m.daysLeft, 0) + plan.days }
      }),
    )
    const m = members.find((x) => x.id === id)
    if (m) setAnnounce(`${m.name} renewed`)
  }
  const remind = (id: string) => {
    setReminded((r) => [...r, id])
    const m = members.find((x) => x.id === id)
    if (m) setAnnounce(`Renewal reminder sent to ${m.name} on WhatsApp`)
  }
  const checkIn = (id: string) => {
    setScanned(id)
    const m = members.find((x) => x.id === id)
    if (!m) return
    const ok = m.daysLeft >= 0
    setLog((l) => [{ name: m.name, time: '09:' + String(10 + l.length).padStart(2, '0'), ok }, ...l].slice(0, 6))
    if (ok) setMembers((all) => all.map((x) => (x.id === id ? { ...x, visits: x.visits + 1 } : x)))
    setAnnounce(ok ? `Access granted for ${m.name}` : `Access denied for ${m.name}: membership expired`)
  }
  const submit = () => {
    const plan = plans.find((p) => p.id === form.plan)!
    const m: Member = {
      id: `G-${1050 + members.length - initialMembers.length}`,
      name: form.name.trim() || 'Giulia Rossi',
      phone: form.phone.trim() || '+39 340 000 1234',
      plan: plan.name,
      daysLeft: plan.days,
      visits: 0,
      color: HUE,
    }
    setMembers((all) => [m, ...all])
    setCreated(m)
    setForm({ name: '', phone: '', plan: 'm1', pay: 'Card' })
    setAnnounce(`${m.name} registered on the ${plan.name} plan`)
  }

  const active = members.filter((m) => status(m.daysLeft) !== 'expired').length
  const expiring = members.filter((m) => status(m.daysLeft) === 'expiring')
  const expired = members.filter((m) => status(m.daysLeft) === 'expired').length
  const shown = members.filter((m) => filter === 'All' || statusLabel[status(m.daysLeft)] === filter)
  const sel = members.find((m) => m.id === scanned)
  const field = 'h-9 w-full rounded-lg border border-fg/[0.12] bg-white px-3 text-[12.5px] outline-none focus:border-[color:var(--hue)]'

  return (
    <AppShell brand="GymDesk" hue={HUE} views={gymViews} active={view} onNav={onViewChange} interactive={interactive} user="FR" search="Search members, phone, ID…" extraNav={[{ label: 'Classes', icon: 'calendar' }, { label: 'Payments', icon: 'card' }]}>
      <p className="sr-only" aria-live="polite">{announce}</p>

      {view === 'overview' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="Good morning, Federica" sub="Iron Valley Gym · Brescia · demo data" actions={<Btn hue={HUE} interactive={interactive} onClick={() => onViewChange?.('register')}><Icon name="plus" size={13} /> New member</Btn>} />
          <div className="grid grid-cols-4 gap-3">
            <Kpi label="Active members" value={String(active)} delta={6} />
            <Kpi label="Expiring in 7 days" value={String(expiring.length)} />
            <Kpi label="Expired, not renewed" value={String(expired)} />
            <Kpi label="Revenue this month" value={eur(6840)} delta={9} />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[1.25fr_1fr] gap-3">
            <Panel title="Check-ins by hour · today">
              <div className="h-[190px]"><BarChart data={[4, 12, 18, 9, 6, 5, 7, 14, 22, 26, 15, 6]} color={HUE} height={190} highlight={9} /></div>
              <div className="mt-1 flex justify-between font-mono text-[10px] text-fg/62">
                <span>06:00</span><span>12:00</span><span>17:00</span><span>22:00</span>
              </div>
            </Panel>
            <Panel title="Expiring soon" action={<span className="text-[11px] text-fg/62">Automatic WhatsApp reminder at 7, 3 and 1 days</span>}>
              <ul className="flex flex-col">
                {expiring.map((m) => (
                  <li key={m.id} className="flex items-center gap-2.5 border-t border-fg/[0.08] py-2.5 first:border-0">
                    <Avatar name={m.name} color={m.color} />
                    <div className="min-w-0">
                      <p className="truncate text-[12.5px] text-fg/90">{m.name}</p>
                      <p className="text-[11px] text-fg/64">{m.plan} · {left(m.daysLeft)}</p>
                    </div>
                    <div className="ml-auto flex gap-1.5">
                      <Btn ghost interactive={interactive} onClick={() => remind(m.id)}>
                        <Icon name={reminded.includes(m.id) ? 'check' : 'message'} size={12} /> {reminded.includes(m.id) ? 'Sent' : 'Remind'}
                      </Btn>
                      <Btn hue={HUE} interactive={interactive} onClick={() => renew(m.id)}>Renew</Btn>
                    </div>
                  </li>
                ))}
                {expiring.length === 0 && <li className="py-6 text-center text-[12px] text-fg/62">No memberships expire this week.</li>}
              </ul>
            </Panel>
          </div>
        </div>
      )}

      {view === 'members' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Members" sub={`${members.length} members · expiry is checked automatically every night`} actions={<Seg options={['All', 'Active', 'Expiring', 'Expired']} value={filter} onChange={setFilter} interactive={interactive} />} />
          <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-fg/[0.09]">
            <table className="w-full text-left text-[12.5px]">
              <thead className="bg-fg/[0.03] text-[11px] uppercase tracking-wide text-fg/62">
                <tr>
                  {['Member', 'ID', 'Plan', 'Membership', 'Visits', 'Status', ''].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h || <span className="sr-only">Actions</span>}</th>)}
                </tr>
              </thead>
              <tbody>
                {shown.map((m) => {
                  const s = status(m.daysLeft)
                  return (
                    <tr key={m.id} className="border-t border-fg/[0.07]">
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={m.name} color={m.color} />
                          <div>
                            <p className="text-fg/90">{m.name}</p>
                            <p className="text-[11px] text-fg/62">{m.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 font-mono text-[11.5px] text-fg/66">{m.id}</td>
                      <td className="px-4 text-fg/82">{m.plan}</td>
                      <td className={cn('px-4 tabular-nums', s === 'expired' ? 'text-[#a82727]' : s === 'expiring' ? 'text-[#8a5208]' : 'text-fg/82')}>{left(m.daysLeft)}</td>
                      <td className="px-4 tabular-nums text-fg/82">{m.visits}</td>
                      <td className="px-4"><Status tone={statusTone[s]}>{statusLabel[s]}</Status></td>
                      <td className="px-4 text-right">
                        {s !== 'active' && <Btn hue={HUE} interactive={interactive} onClick={() => renew(m.id)}>Renew</Btn>}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {view === 'checkin' && (
        <div className="grid h-full grid-cols-[1fr_320px] gap-4">
          <div className="flex min-h-0 flex-col">
            <PageTitle title="Front desk check-in" sub="Members scan their QR code, or staff pick them from the list" />
            <div className="mb-4 flex flex-wrap gap-2">
              {members.slice(0, 8).map((m) => (
                <button key={m.id} type="button" tabIndex={interactive ? 0 : -1} onClick={() => checkIn(m.id)} className={cn('flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[12px] transition', scanned === m.id ? 'border-[color:var(--hue)] bg-fg/[0.04]' : 'border-fg/[0.1] hover:bg-fg/[0.04]')}>
                  <Avatar name={m.name} color={m.color} /> {m.name.split(' ')[0]}
                </button>
              ))}
            </div>
            {sel && (
              <Panel className="flex flex-1 items-center gap-8 p-8">
                <div className={cn('grid size-36 shrink-0 place-items-center rounded-2xl text-white', sel.daysLeft >= 0 ? 'bg-[#0d8050]' : 'bg-[#c62f2f]')}>
                  <Icon name={sel.daysLeft >= 0 ? 'check' : 'x'} size={64} strokeWidth={2.5} />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-fg/62">{sel.id}</p>
                  <p className="mt-1 text-[26px] font-semibold tracking-tight">{sel.name}</p>
                  <p className={cn('mt-2 text-[16px] font-medium', sel.daysLeft >= 0 ? 'text-[#0a6e45]' : 'text-[#a82727]')}>{sel.daysLeft >= 0 ? 'Access granted' : 'Access denied · membership expired'}</p>
                  <p className="mt-1 text-[13px] text-fg/66">{sel.plan} · {left(sel.daysLeft)} · {sel.visits} visits</p>
                  {sel.daysLeft < 7 && (
                    <div className="mt-4 flex gap-2">
                      <Btn hue={HUE} interactive={interactive} onClick={() => renew(sel.id)}><Icon name="card" size={13} /> Renew now</Btn>
                      <Btn ghost interactive={interactive} onClick={() => remind(sel.id)}><Icon name="message" size={13} /> {reminded.includes(sel.id) ? 'Reminder sent' : 'Send payment link'}</Btn>
                    </div>
                  )}
                </div>
              </Panel>
            )}
          </div>
          <Panel title="Today's log">
            <ul>
              {log.map((l, i) => (
                <li key={i} className="flex items-center gap-2 border-t border-fg/[0.08] py-2 text-[12px] first:border-0">
                  <span className={cn('size-2 rounded-full', l.ok ? 'bg-[#0d8050]' : 'bg-[#c62f2f]')} />
                  <span className="text-fg/86">{l.name}</span>
                  <span className="ml-auto font-mono text-[11px] text-fg/62">{l.time}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      )}

      {view === 'register' && (
        <div className="grid h-full grid-cols-[1fr_300px] gap-4">
          <div className="flex min-h-0 flex-col">
            <PageTitle title="Register a new member" sub="The membership starts today and its expiry date is set from the plan" />
            <div className="grid grid-cols-2 gap-3">
              <label className="text-[11.5px] text-fg/66">Full name
                <input className={cn(field, 'mt-1')} placeholder="Giulia Rossi" value={form.name} tabIndex={interactive ? 0 : -1} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label className="text-[11.5px] text-fg/66">Phone (WhatsApp)
                <input className={cn(field, 'mt-1')} placeholder="+39 340 000 1234" value={form.phone} tabIndex={interactive ? 0 : -1} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </label>
            </div>
            <p className="mb-2 mt-4 text-[11.5px] text-fg/66">Plan</p>
            <div className="grid grid-cols-4 gap-2.5">
              {plans.map((p) => (
                <button key={p.id} type="button" tabIndex={interactive ? 0 : -1} onClick={() => setForm({ ...form, plan: p.id })} className={cn('rounded-xl border p-3 text-left transition', form.plan === p.id ? 'border-[color:var(--hue)] bg-fg/[0.03]' : 'border-fg/[0.1] hover:bg-fg/[0.03]')}>
                  <p className="text-[12.5px] font-medium">{p.name}</p>
                  <p className="mt-1 text-[18px] font-semibold tabular-nums">{eur(p.price)}</p>
                  <p className="text-[11px] text-fg/62">{p.days} days</p>
                </button>
              ))}
            </div>
            <p className="mb-2 mt-4 text-[11.5px] text-fg/66">Payment</p>
            <div><Seg options={['Card', 'Cash', 'Bank transfer']} value={form.pay} onChange={(pay) => setForm({ ...form, pay })} interactive={interactive} /></div>
            <div className="mt-5 flex items-center gap-3">
              <Btn hue={HUE} interactive={interactive} onClick={submit}><Icon name="check" size={13} /> Register & take payment</Btn>
              <span className="text-[11.5px] text-fg/62">A welcome message with the member's QR code is sent on WhatsApp.</span>
            </div>
          </div>
          <Panel title="Summary">
            {created ? (
              <div>
                <Status tone="green">Registered</Status>
                <p className="mt-3 text-[16px] font-semibold">{created.name}</p>
                <p className="text-[12px] text-fg/66">{created.id} · {created.plan}</p>
                <div className="mt-4 grid place-items-center rounded-xl border border-fg/[0.09] bg-white p-4">
                  <Icon name="qr" size={96} strokeWidth={1.4} />
                  <p className="mt-2 font-mono text-[10.5px] text-fg/62">Member QR · {created.id}</p>
                </div>
                <p className="mt-3 text-[12px] text-fg/66">Expires in {created.daysLeft} days</p>
                <div className="mt-3"><Btn ghost interactive={interactive} onClick={() => onViewChange?.('members')}>View in members <Icon name="arrowRight" size={12} /></Btn></div>
              </div>
            ) : (
              <dl className="flex flex-col gap-3 text-[12px]">
                {(() => {
                  const p = plans.find((x) => x.id === form.plan)!
                  return [
                    ['Plan', p.name],
                    ['Duration', `${p.days} days`],
                    ['Price', eur(p.price)],
                    ['Payment', form.pay],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between border-b border-fg/[0.07] pb-2">
                      <dt className="text-fg/64">{k}</dt>
                      <dd className="font-medium text-fg/90">{v}</dd>
                    </div>
                  ))
                })()}
              </dl>
            )}
          </Panel>
        </div>
      )}
    </AppShell>
  )
}
