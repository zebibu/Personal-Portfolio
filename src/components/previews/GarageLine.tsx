import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Btn, Kpi, PageTitle, Panel, Status, eur, type PreviewProps, type View } from './kit'

const HUE = '#c2410c'

export const garageViews: View[] = [
  { id: 'website', label: 'Website & booking', icon: 'globe' },
  { id: 'workshop', label: 'Workshop board', icon: 'layout' },
  { id: 'job', label: 'Job card', icon: 'wrench' },
  { id: 'invoices', label: 'Invoices', icon: 'card' },
]

const services = [
  { id: 'service', name: 'Full service', price: 189, time: '3 h' },
  { id: 'brakes', name: 'Brake check & pads', price: 140, time: '2 h' },
  { id: 'tyres', name: 'Tyre change', price: 60, time: '45 min' },
  { id: 'diag', name: 'Diagnostics', price: 55, time: '1 h' },
  { id: 'ac', name: 'A/C recharge', price: 85, time: '1 h' },
  { id: 'mot', name: 'Pre-inspection check', price: 45, time: '40 min' },
]
const slots = ['08:30', '09:30', '11:00', '14:00', '15:30', '17:00']
const taken = ['09:30', '15:30']

const stages = [
  { id: 'booked', label: 'Booked', color: '#5b6271' },
  { id: 'inspect', label: 'Inspection', color: '#3352e6' },
  { id: 'parts', label: 'Waiting parts', color: '#b45309' },
  { id: 'repair', label: 'In repair', color: '#c2410c' },
  { id: 'ready', label: 'Ready', color: '#0d8050' },
]

type Job = { id: string; plate: string; car: string; owner: string; service: string; stage: string; eta: string }
const initialJobs: Job[] = [
  { id: 'J-311', plate: 'FG 482 KT', car: 'Fiat Panda 1.2', owner: 'Roberto Villa', service: 'Full service', stage: 'booked', eta: '11:00' },
  { id: 'J-312', plate: 'GA 219 LM', car: 'VW Golf 2.0 TDI', owner: 'Anna Ricci', service: 'Brakes', stage: 'inspect', eta: '12:30' },
  { id: 'J-308', plate: 'EZ 774 PR', car: 'Toyota Yaris Hybrid', owner: 'Paolo Neri', service: 'Diagnostics', stage: 'parts', eta: 'Tomorrow' },
  { id: 'J-309', plate: 'FL 330 CD', car: 'Ford Focus SW', owner: 'Laura Testa', service: 'A/C recharge', stage: 'repair', eta: '10:45' },
  { id: 'J-310', plate: 'GD 105 XY', car: 'Renault Clio', owner: 'Marco Pini', service: 'Tyre change', stage: 'repair', eta: '10:15' },
  { id: 'J-305', plate: 'FK 918 AB', car: 'Peugeot 208', owner: 'Silvia Cattaneo', service: 'Full service', stage: 'ready', eta: 'Done' },
]

const checklist = [
  { item: 'Front brake pads', state: 'replace', note: '2 mm left' },
  { item: 'Rear brake pads', state: 'ok', note: '6 mm' },
  { item: 'Brake discs', state: 'ok', note: 'Within tolerance' },
  { item: 'Brake fluid', state: 'advise', note: 'Due in 3 months' },
  { item: 'Tyres', state: 'ok', note: '5 mm tread' },
  { item: 'Lights & wipers', state: 'ok', note: '—' },
]
const lines = [
  { d: 'Front brake pads (OEM)', q: 1, p: 68 },
  { d: 'Labour · brake service', q: 1.5, p: 48 },
  { d: 'Brake cleaner & consumables', q: 1, p: 9 },
]

const invoices = [
  { n: 'INV-2026-0418', who: 'Silvia Cattaneo', car: 'Peugeot 208', total: 231.8, st: 'Paid' },
  { n: 'INV-2026-0417', who: 'Giorgio Sala', car: 'Audi A3', total: 512.4, st: 'Paid' },
  { n: 'INV-2026-0416', who: 'Federico Riva', car: 'Fiat 500X', total: 96.0, st: 'Unpaid' },
  { n: 'INV-2026-0415', who: 'Beatrice Longo', car: 'Opel Corsa', total: 344.5, st: 'Paid' },
  { n: 'INV-2026-0414', who: 'Andrea Costa', car: 'BMW 320d', total: 780.0, st: 'Overdue' },
]

export function GarageLinePreview({ view = 'website', onViewChange, interactive }: PreviewProps) {
  const [svc, setSvc] = useState('brakes')
  const [slot, setSlot] = useState('11:00')
  const [plate, setPlate] = useState('')
  const [booked, setBooked] = useState<string | null>(null)
  const [jobs, setJobs] = useState(initialJobs)
  const [approval, setApproval] = useState<'pending' | 'sent' | 'approved'>('pending')
  const [paid, setPaid] = useState<string[]>([])
  const [announce, setAnnounce] = useState('')

  const book = () => {
    const s = services.find((x) => x.id === svc)!
    const p = plate.trim().toUpperCase() || 'GB 501 TZ'
    setJobs((j) => [{ id: `J-${313 + j.length - initialJobs.length}`, plate: p, car: 'New booking', owner: 'Online customer', service: s.name, stage: 'booked', eta: slot }, ...j])
    setBooked(`${s.name} · today ${slot} · ${p}`)
    setAnnounce(`Booking confirmed: ${s.name} at ${slot}`)
  }
  const advance = (id: string) => {
    setJobs((all) =>
      all.map((j) => {
        if (j.id !== id) return j
        const i = stages.findIndex((s) => s.id === j.stage)
        return i < stages.length - 1 ? { ...j, stage: stages[i + 1].id, eta: stages[i + 1].id === 'ready' ? 'Done' : j.eta } : j
      }),
    )
    const j = jobs.find((x) => x.id === id)
    if (j) setAnnounce(`${j.plate} moved forward. The customer is notified by WhatsApp.`)
  }
  const sendApproval = () => {
    setApproval('sent')
    setAnnounce('Estimate sent to Anna Ricci on WhatsApp')
    window.setTimeout(() => setApproval('approved'), 1600)
  }

  const subtotal = lines.reduce((t, l) => t + l.q * l.p, 0)
  const vat = subtotal * 0.22
  const svcSel = services.find((x) => x.id === svc)!
  const field = 'h-9 w-full rounded-lg border border-fg/[0.12] bg-white px-3 text-[12.5px] outline-none focus:border-[color:var(--hue)]'

  return (
    <AppShell brand="GarageLine" hue={HUE} views={garageViews} active={view} onNav={onViewChange} interactive={interactive} user="GP" search="Search plate, customer, job…" extraNav={[{ label: 'Customers', icon: 'users' }, { label: 'Parts stock', icon: 'box' }]}>
      <p className="sr-only" aria-live="polite">{announce}</p>

      {view === 'website' && (
        <div className="-m-6 flex h-[calc(100%+48px)] flex-col overflow-hidden">
          <div className="relative flex items-center justify-between bg-[#1c1917] px-8 py-3 text-white">
            <span className="flex items-center gap-2 text-[14px] font-semibold"><Icon name="wrench" size={16} style={{ color: '#fb923c' }} /> Officina Rossi · Brescia</span>
            <span className="flex gap-5 text-[12px] text-white/70"><span>Services</span><span>Prices</span><span>Reviews ★ 4.9</span><span>Contact</span></span>
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[1fr_400px] gap-6 bg-gradient-to-br from-[#fff7ed] to-white p-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c2410c]">Family garage since 1998 · demo site</p>
              <h3 className="mt-2 text-[34px] font-semibold leading-[1.05] tracking-[-0.03em]">Book your car service online in under a minute.</h3>
              <p className="mt-3 max-w-[460px] text-[13.5px] text-fg/70">Clear fixed prices, photo updates on WhatsApp while we work, and nothing done without your approval.</p>
              <div className="mt-6 grid grid-cols-3 gap-2.5">
                {services.map((s) => (
                  <button key={s.id} type="button" tabIndex={interactive ? 0 : -1} onClick={() => setSvc(s.id)} className={cn('rounded-xl border bg-white p-3 text-left transition', svc === s.id ? 'border-[#c2410c] shadow-sm' : 'border-fg/[0.1] hover:border-fg/20')}>
                    <p className="text-[12.5px] font-medium">{s.name}</p>
                    <p className="mt-1 text-[11.5px] text-fg/62">from <span className="font-semibold text-fg">{eur(s.price)}</span> · {s.time}</p>
                  </button>
                ))}
              </div>
              <div className="mt-5 flex gap-5 text-[12px] text-fg/70">
                <span className="flex items-center gap-1.5"><Icon name="shield" size={14} style={{ color: HUE }} /> 12-month warranty</span>
                <span className="flex items-center gap-1.5"><Icon name="car" size={14} style={{ color: HUE }} /> Free courtesy car</span>
                <span className="flex items-center gap-1.5"><Icon name="message" size={14} style={{ color: HUE }} /> WhatsApp updates</span>
              </div>
            </div>
            <div className="rounded-2xl border border-fg/[0.1] bg-white p-5 shadow-[0_20px_50px_-30px_rgba(0,0,0,.35)]">
              {booked ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="grid size-14 place-items-center rounded-full bg-[#0d8050] text-white"><Icon name="check" size={28} strokeWidth={2.5} /></span>
                  <p className="mt-4 text-[17px] font-semibold">Booking confirmed</p>
                  <p className="mt-1 text-[12.5px] text-fg/66">{booked}</p>
                  <p className="mt-3 text-[12px] text-fg/62">Confirmation and a reminder the day before are sent on WhatsApp.</p>
                  <div className="mt-4 flex gap-2">
                    <Btn ghost interactive={interactive} onClick={() => setBooked(null)}>New booking</Btn>
                    <Btn hue={HUE} interactive={interactive} onClick={() => onViewChange?.('workshop')}>See it in the workshop <Icon name="arrowRight" size={12} /></Btn>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-[15px] font-semibold">Book: {svcSel.name}</p>
                  <p className="text-[12px] text-fg/62">Today, Wednesday · from {eur(svcSel.price)}</p>
                  <p className="mb-2 mt-4 text-[11.5px] text-fg/66">Available times</p>
                  <div className="grid grid-cols-3 gap-2">
                    {slots.map((s) => (
                      <button key={s} type="button" disabled={taken.includes(s)} tabIndex={interactive ? 0 : -1} onClick={() => setSlot(s)} className={cn('h-9 rounded-lg border text-[12.5px] tabular-nums transition', taken.includes(s) ? 'border-fg/[0.06] text-fg/30 line-through' : slot === s ? 'border-[#c2410c] bg-[#c2410c] text-white' : 'border-fg/[0.12] hover:border-fg/25')}>
                        {s}
                      </button>
                    ))}
                  </div>
                  <label className="mt-4 block text-[11.5px] text-fg/66">Number plate
                    <input className={cn(field, 'mt-1 font-mono uppercase')} placeholder="GB 501 TZ" value={plate} tabIndex={interactive ? 0 : -1} onChange={(e) => setPlate(e.target.value)} />
                  </label>
                  <label className="mt-3 block text-[11.5px] text-fg/66">WhatsApp number
                    <input className={cn(field, 'mt-1')} placeholder="+39 340 000 1234" tabIndex={interactive ? 0 : -1} />
                  </label>
                  <button type="button" tabIndex={interactive ? 0 : -1} onClick={book} className="mt-4 h-10 w-full rounded-lg bg-[#c2410c] text-[13px] font-medium text-white transition hover:brightness-110">Confirm booking</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {view === 'workshop' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Workshop board" sub="Today · 3 bays · each step sends the customer an update on WhatsApp" />
          <div className="grid min-h-0 flex-1 grid-cols-5 gap-3">
            {stages.map((s) => {
              const col = jobs.filter((j) => j.stage === s.id)
              return (
                <div key={s.id} className="flex min-h-0 flex-col rounded-xl border border-fg/[0.08] bg-fg/[0.015] p-2.5">
                  <div className="mb-2.5 flex items-center gap-2 px-1">
                    <span className="size-2 rounded-full" style={{ background: s.color }} />
                    <span className="text-[12px] font-medium text-fg/82">{s.label}</span>
                    <span className="ml-auto rounded bg-fg/[0.06] px-1.5 font-mono text-[10.5px] text-fg/66">{col.length}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    {col.map((j) => (
                      <article key={j.id} className="rounded-lg border border-fg/[0.1] bg-white p-3 shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="rounded border border-fg/20 bg-[#f8fafc] px-1.5 py-0.5 font-mono text-[11px] font-semibold tracking-wide">{j.plate}</span>
                          <span className="font-mono text-[10px] text-fg/62">{j.id}</span>
                        </div>
                        <p className="mt-2 text-[12.5px] font-medium">{j.car}</p>
                        <p className="text-[11.5px] text-fg/64">{j.service} · {j.owner}</p>
                        <div className="mt-2.5 flex items-center justify-between">
                          <span className="flex items-center gap-1 text-[11px] text-fg/62"><Icon name="clock" size={11} /> {j.eta}</span>
                          {s.id !== 'ready' ? (
                            <button type="button" tabIndex={interactive ? 0 : -1} onClick={() => advance(j.id)} aria-label={`Move ${j.plate} to the next step`} className="grid size-6 place-items-center rounded-md border border-fg/[0.1] text-fg/66 transition hover:bg-fg/[0.05] hover:text-fg">
                              <Icon name="arrowRight" size={12} />
                            </button>
                          ) : (
                            <Status tone="green">Collect</Status>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {view === 'job' && (
        <div className="grid h-full grid-cols-[1fr_340px] gap-4">
          <div className="flex min-h-0 flex-col gap-4">
            <PageTitle title="J-312 · VW Golf 2.0 TDI" sub="GA 219 LM · Anna Ricci · 84,210 km · brake noise when stopping" actions={<Status tone="blue">Inspection</Status>} />
            <Panel title="Digital inspection">
              <ul className="grid grid-cols-2 gap-x-6">
                {checklist.map((c) => (
                  <li key={c.item} className="flex items-center gap-3 border-t border-fg/[0.07] py-2.5 text-[12.5px]">
                    <span className={cn('grid size-6 place-items-center rounded-full text-white', c.state === 'ok' ? 'bg-[#0d8050]' : c.state === 'advise' ? 'bg-[#b45309]' : 'bg-[#c62f2f]')}>
                      <Icon name={c.state === 'ok' ? 'check' : 'alert'} size={12} strokeWidth={2.4} />
                    </span>
                    <span className="text-fg/90">{c.item}</span>
                    <span className="ml-auto text-[11.5px] text-fg/62">{c.note}</span>
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel title="Photos sent to the customer">
              <div className="grid grid-cols-4 gap-2.5">
                {['Front pads', 'Disc surface', 'Fluid level', 'Tyre tread'].map((t) => (
                  <div key={t} className="grid aspect-[4/3] place-items-center rounded-lg bg-gradient-to-br from-[#e7e5e4] to-[#d6d3d1] text-[11px] text-fg/60">
                    <span className="flex flex-col items-center gap-1"><Icon name="car" size={20} /> {t}</span>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
          <Panel title="Estimate" className="flex flex-col">
            <ul className="text-[12.5px]">
              {lines.map((l) => (
                <li key={l.d} className="flex justify-between border-b border-fg/[0.07] py-2">
                  <span className="text-fg/86">{l.d}{l.q !== 1 && <span className="text-fg/60"> × {l.q} h</span>}</span>
                  <span className="tabular-nums">{eur(l.q * l.p)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-3 flex flex-col gap-1.5 text-[12.5px]">
              <div className="flex justify-between text-fg/66"><dt>Subtotal</dt><dd className="tabular-nums">€{subtotal.toFixed(2)}</dd></div>
              <div className="flex justify-between text-fg/66"><dt>VAT 22%</dt><dd className="tabular-nums">€{vat.toFixed(2)}</dd></div>
              <div className="flex justify-between text-[15px] font-semibold"><dt>Total</dt><dd className="tabular-nums">€{(subtotal + vat).toFixed(2)}</dd></div>
            </dl>
            <div className="mt-auto rounded-xl border border-fg/[0.09] bg-fg/[0.02] p-3">
              <p className="text-[12px] font-medium">Customer approval</p>
              <p className="mt-0.5 text-[11.5px] text-fg/64">
                {approval === 'pending' && 'Not sent yet'}
                {approval === 'sent' && 'Sent on WhatsApp · waiting for reply…'}
                {approval === 'approved' && 'Approved by Anna Ricci via WhatsApp link · 09:41'}
              </p>
              <div className="mt-2.5">
                {approval === 'approved' ? (
                  <Status tone="green">Approved · start repair</Status>
                ) : (
                  <Btn hue={HUE} interactive={interactive} onClick={sendApproval}><Icon name="message" size={13} /> {approval === 'sent' ? 'Sending…' : 'Send estimate on WhatsApp'}</Btn>
                )}
              </div>
            </div>
          </Panel>
        </div>
      )}

      {view === 'invoices' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="Invoices & payments" sub="December · invoices are generated from approved job cards" />
          <div className="grid grid-cols-4 gap-3">
            <Kpi label="Invoiced this month" value={eur(18460)} delta={12} />
            <Kpi label="Jobs completed" value="96" delta={7} />
            <Kpi label="Average job value" value={eur(192)} delta={4} />
            <Kpi label="Unpaid" value={eur(876)} />
          </div>
          <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-fg/[0.09]">
            <table className="w-full text-left text-[12.5px]">
              <thead className="bg-fg/[0.03] text-[11px] uppercase tracking-wide text-fg/62">
                <tr>{['Invoice', 'Customer', 'Vehicle', 'Total', 'Status', ''].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h || <span className="sr-only">Actions</span>}</th>)}</tr>
              </thead>
              <tbody>
                {invoices.map((i) => {
                  const st = paid.includes(i.n) ? 'Paid' : i.st
                  return (
                    <tr key={i.n} className="border-t border-fg/[0.07]">
                      <td className="px-4 py-3 font-mono text-[11.5px]">{i.n}</td>
                      <td className="px-4 text-fg/86">{i.who}</td>
                      <td className="px-4 text-fg/70">{i.car}</td>
                      <td className="px-4 tabular-nums">€{i.total.toFixed(2)}</td>
                      <td className="px-4"><Status tone={st === 'Paid' ? 'green' : st === 'Overdue' ? 'red' : 'amber'}>{st}</Status></td>
                      <td className="px-4 text-right">
                        {st !== 'Paid' && <Btn ghost interactive={interactive} onClick={() => { setPaid((p) => [...p, i.n]); setAnnounce(`${i.n} marked as paid`) }}><Icon name="check" size={12} /> Mark as paid</Btn>}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AppShell>
  )
}
