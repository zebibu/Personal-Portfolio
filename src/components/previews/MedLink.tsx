import { useState } from 'react'
import { BarChart } from '@/components/charts/Charts'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Avatar, Btn, Kpi, PageTitle, Panel, Seg, Status, etb, type PreviewProps, type View } from './kit'

const HUE = '#0e7490'

export const medViews: View[] = [
  { id: 'overview', label: 'Hospital overview', icon: 'home' },
  { id: 'appointments', label: 'Appointments', icon: 'calendar' },
  { id: 'consult', label: 'Online consultation', icon: 'message' },
  { id: 'patients', label: 'Patient record', icon: 'user' },
  { id: 'pharmacy', label: 'Pharmacy', icon: 'box' },
]

type ApptState = 'booked' | 'checked-in' | 'with-doctor' | 'done'
type Appt = { id: string; time: string; patient: string; doctor: string; dept: string; mode: 'In person' | 'Online'; state: ApptState; color: string }
const initialAppts: Appt[] = [
  { id: 'A-201', time: '08:30', patient: 'Almaz Tesfaye', doctor: 'Dr. Yared Bekele', dept: 'Internal medicine', mode: 'In person', state: 'done', color: '#be185d' },
  { id: 'A-202', time: '09:00', patient: 'Kebede Alemu', doctor: 'Dr. Yared Bekele', dept: 'Internal medicine', mode: 'In person', state: 'with-doctor', color: '#2c49d8' },
  { id: 'A-203', time: '09:20', patient: 'Hana Girma', doctor: 'Dr. Meron Haile', dept: 'Paediatrics', mode: 'Online', state: 'checked-in', color: '#0a6e45' },
  { id: 'A-204', time: '09:40', patient: 'Solomon Tadesse', doctor: 'Dr. Yared Bekele', dept: 'Internal medicine', mode: 'Online', state: 'booked', color: '#b45309' },
  { id: 'A-205', time: '10:00', patient: 'Rahel Mekonnen', doctor: 'Dr. Samuel Abebe', dept: 'Cardiology', mode: 'In person', state: 'booked', color: '#6236d8' },
  { id: 'A-206', time: '10:30', patient: 'Dawit Wolde', doctor: 'Dr. Meron Haile', dept: 'Paediatrics', mode: 'In person', state: 'booked', color: '#5b6271' },
]
const next: Record<ApptState, ApptState> = { booked: 'checked-in', 'checked-in': 'with-doctor', 'with-doctor': 'done', done: 'done' }
const stateMeta: Record<ApptState, { label: string; tone: 'gray' | 'blue' | 'amber' | 'green'; action: string }> = {
  booked: { label: 'Booked', tone: 'gray', action: 'Check in' },
  'checked-in': { label: 'Waiting', tone: 'blue', action: 'Call in' },
  'with-doctor': { label: 'With doctor', tone: 'amber', action: 'Finish' },
  done: { label: 'Done', tone: 'green', action: '' },
}

const doctors = [
  { name: 'Dr. Yared Bekele', dept: 'Internal medicine', fee: 600 },
  { name: 'Dr. Meron Haile', dept: 'Paediatrics', fee: 550 },
  { name: 'Dr. Samuel Abebe', dept: 'Cardiology', fee: 900 },
]
const slots = ['11:00', '11:30', '14:00', '14:30', '15:30']

type Msg = { from: 'patient' | 'doctor'; text: string; time: string }
const initialMsgs: Msg[] = [
  { from: 'patient', text: 'Good morning doctor. My daughter has had a fever since yesterday evening, 38.6 °C this morning.', time: '09:21' },
  { from: 'patient', text: 'She is 6 years old, 21 kg. She is drinking but not eating much.', time: '09:22' },
  { from: 'doctor', text: 'Thank you, Hana. Any cough, ear pain, rash or vomiting?', time: '09:23' },
  { from: 'patient', text: 'A sore throat and a little cough. No rash, no vomiting.', time: '09:24' },
]
const quick = ['Please bring her in if the fever lasts more than 3 days.', 'Give plenty of fluids and let her rest.', 'I am sending the prescription to the pharmacy now.']

type Drug = { id: string; name: string; dose: string; stock: number; min: number; expiry: string; price: number }
const initialDrugs: Drug[] = [
  { id: 'd1', name: 'Paracetamol syrup 120 mg/5 ml', dose: '10 ml every 6 h if fever, max 4 doses/day', stock: 46, min: 20, expiry: 'Aug 2027', price: 85 },
  { id: 'd2', name: 'Amoxicillin suspension 250 mg/5 ml', dose: '10 ml three times a day for 7 days', stock: 12, min: 15, expiry: 'Mar 2027', price: 160 },
  { id: 'd3', name: 'Metformin 500 mg', dose: '1 tablet twice a day with meals', stock: 820, min: 300, expiry: 'Nov 2027', price: 4 },
  { id: 'd4', name: 'Amlodipine 5 mg', dose: '1 tablet once a day', stock: 240, min: 200, expiry: 'Jan 2027', price: 6 },
  { id: 'd5', name: 'ORS sachets', dose: '1 sachet in 1 L water, sip after each loose stool', stock: 18, min: 50, expiry: 'Feb 2027', price: 12 },
]

type Rx = { id: string; patient: string; doctor: string; items: string[]; total: number; state: 'new' | 'ready' | 'collected'; delivery: 'Pickup' | 'Delivery'; fromOnline?: boolean }
const initialRx: Rx[] = [
  { id: 'RX-551', patient: 'Kebede Alemu', doctor: 'Dr. Yared Bekele', items: ['Metformin 500 mg × 60', 'Amlodipine 5 mg × 30'], total: 420, state: 'new', delivery: 'Pickup' },
  { id: 'RX-549', patient: 'Almaz Tesfaye', doctor: 'Dr. Yared Bekele', items: ['ORS sachets × 10'], total: 120, state: 'ready', delivery: 'Delivery' },
  { id: 'RX-547', patient: 'Tigist Assefa', doctor: 'Dr. Samuel Abebe', items: ['Amlodipine 5 mg × 30'], total: 180, state: 'collected', delivery: 'Pickup' },
]

export function MedLinkPreview({ view = 'overview', onViewChange, interactive }: PreviewProps) {
  const [appts, setAppts] = useState(initialAppts)
  const [book, setBook] = useState({ doctor: doctors[0].name, slot: '11:00', mode: 'In person' })
  const [msgs, setMsgs] = useState(initialMsgs)
  const [rxDraft, setRxDraft] = useState<string[]>(['d1'])
  const [rxSent, setRxSent] = useState(false)
  const [rxs, setRxs] = useState(initialRx)
  const [drugs, setDrugs] = useState(initialDrugs)
  const [ordered, setOrdered] = useState<string[]>([])
  const [rxFilter, setRxFilter] = useState('All')
  const [announce, setAnnounce] = useState('')

  const advance = (id: string) => {
    const a = appts.find((x) => x.id === id)
    if (!a) return
    setAppts((all) => all.map((x) => (x.id === id ? { ...x, state: next[x.state] } : x)))
    setAnnounce(`${a.patient}: ${stateMeta[next[a.state]].label}`)
  }
  const doBook = () => {
    const d = doctors.find((x) => x.name === book.doctor)!
    const a: Appt = { id: `A-${207 + appts.length - initialAppts.length}`, time: book.slot, patient: 'Mulu Desta', doctor: d.name, dept: d.dept, mode: book.mode as Appt['mode'], state: 'booked', color: HUE }
    setAppts((all) => [...all, a].sort((x, y) => x.time.localeCompare(y.time)))
    setAnnounce(`Appointment booked with ${d.name} at ${book.slot}. Confirmation sent by SMS.`)
  }
  const send = (text: string) => {
    setMsgs((m) => [...m, { from: 'doctor', text, time: `09:${25 + m.length - initialMsgs.length}` }])
    setAnnounce('Message sent to Hana Girma')
  }
  const toggleDrug = (id: string) => {
    setRxSent(false)
    setRxDraft((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]))
  }
  const sendRx = () => {
    const items = rxDraft.map((id) => drugs.find((d) => d.id === id)!)
    setRxs((all) => [{ id: `RX-${552 + all.length - initialRx.length}`, patient: 'Hana Girma (for Liya, 6 y)', doctor: 'Dr. Meron Haile', items: items.map((d) => `${d.name} × 1`), total: items.reduce((s, d) => s + d.price, 0), state: 'new', delivery: 'Delivery', fromOnline: true }, ...all])
    setRxSent(true)
    setMsgs((m) => [...m, { from: 'doctor', text: `Prescription sent to the hospital pharmacy: ${items.map((d) => d.name.split(' ').slice(0, 1).join(' ')).join(', ')}. It will be delivered to you today.`, time: '09:31' }])
    setAnnounce('Prescription sent to the pharmacy')
  }
  const dispense = (id: string) => {
    const rx = rxs.find((x) => x.id === id)
    if (!rx) return
    setRxs((all) => all.map((x) => (x.id === id ? { ...x, state: x.state === 'new' ? 'ready' : 'collected' } : x)))
    if (rx.state === 'new') {
      setDrugs((all) => all.map((d) => (rx.items.some((i) => i.startsWith(d.name)) ? { ...d, stock: Math.max(0, d.stock - 1) } : d)))
      setAnnounce(`${rx.id} prepared. ${rx.delivery === 'Delivery' ? 'Handed to the rider.' : 'Patient notified by SMS.'}`)
    } else setAnnounce(`${rx.id} ${rx.delivery === 'Delivery' ? 'delivered' : 'collected'}`)
  }
  const reorder = (id: string) => {
    setOrdered((o) => [...o, id])
    const d = drugs.find((x) => x.id === id)
    if (d) setAnnounce(`Reorder sent to the supplier for ${d.name}`)
  }

  const waiting = appts.filter((a) => a.state === 'checked-in').length
  const online = appts.filter((a) => a.mode === 'Online').length
  const newRx = rxs.filter((r) => r.state === 'new').length
  const shownRx = rxs.filter((r) => rxFilter === 'All' || (rxFilter === 'To prepare' ? r.state === 'new' : rxFilter === 'Ready' ? r.state === 'ready' : r.state === 'collected'))
  const fee = doctors.find((d) => d.name === book.doctor)!.fee

  return (
    <AppShell brand="MedLink" hue={HUE} views={medViews} active={view} onNav={onViewChange} interactive={interactive} user="YB" search="Search patient, MRN, phone…" extraNav={[{ label: 'Laboratory', icon: 'target' }, { label: 'Billing', icon: 'card' }]}>
      <p className="sr-only" aria-live="polite">{announce}</p>

      {view === 'overview' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="Selam General Hospital" sub="Addis Ababa · outpatient, online clinic and pharmacy · demo data" actions={<Btn hue={HUE} interactive={interactive} onClick={() => onViewChange?.('appointments')}><Icon name="plus" size={13} /> Book appointment</Btn>} />
          <div className="grid grid-cols-4 gap-3">
            <Kpi label="Appointments today" value={String(appts.length + 58)} delta={6} />
            <Kpi label="Patients waiting" value={String(waiting)} />
            <Kpi label="Online consultations" value={String(online + 12)} delta={22} />
            <Kpi label="Prescriptions to prepare" value={String(newRx)} />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[1.2fr_1fr] gap-3">
            <Panel title="Patients by hour · today">
              <div className="h-[170px]"><BarChart data={[6, 14, 18, 15, 9, 4, 11, 13, 10, 5]} color={HUE} height={170} highlight={2} /></div>
              <div className="mt-1 flex justify-between font-mono text-[10px] text-fg/62"><span>08:00</span><span>12:00</span><span>14:00</span><span>17:00</span></div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-[12px]">
                {[['Average wait', '14 min'], ['No-shows', '3%'], ['Beds occupied', '41 / 48']].map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-fg/[0.04] px-3 py-2"><p className="text-[11px] text-fg/64">{k}</p><p className="font-semibold tabular-nums">{v}</p></div>
                ))}
              </div>
            </Panel>
            <Panel title="Doctors on duty">
              <ul>
                {doctors.map((d) => {
                  const mine = appts.filter((a) => a.doctor === d.name)
                  const busy = mine.some((a) => a.state === 'with-doctor')
                  return (
                    <li key={d.name} className="flex items-center gap-2.5 border-t border-fg/[0.08] py-2.5 first:border-0">
                      <Avatar name={d.name.replace('Dr. ', '')} color={HUE} />
                      <div className="min-w-0"><p className="text-[12.5px] text-fg/90">{d.name}</p><p className="text-[11px] text-fg/64">{d.dept} · {mine.length} {mine.length === 1 ? 'appointment' : 'appointments'}</p></div>
                      <span className="ml-auto">{busy ? <Status tone="amber">In consultation</Status> : <Status tone="green">Available</Status>}</span>
                    </li>
                  )
                })}
              </ul>
              <p className="mt-3 rounded-lg bg-[#b45309]/[0.08] px-3 py-2 text-[11.5px] text-[#8a5208]">Amoxicillin suspension and ORS are below their minimum stock in the pharmacy.</p>
            </Panel>
          </div>
        </div>
      )}

      {view === 'appointments' && (
        <div className="grid h-full grid-cols-[1fr_290px] gap-4">
          <div className="flex min-h-0 flex-col">
            <PageTitle title="Appointments · today" sub="Reception checks patients in; doctors call them from the queue" />
            <ul className="flex flex-col gap-2">
              {appts.map((a) => (
                <li key={a.id} className={cn('flex items-center gap-3 rounded-xl border border-fg/[0.09] px-4 py-2.5', a.state === 'done' && 'bg-fg/[0.035]')}>
                  <span className="w-11 font-mono text-[11.5px] text-fg/66">{a.time}</span>
                  <Avatar name={a.patient} color={a.color} />
                  <div className="min-w-0">
                    <p className="text-[12.5px] text-fg/90">{a.patient}</p>
                    <p className="text-[11px] text-fg/64">{a.doctor} · {a.dept}</p>
                  </div>
                  <span className="ml-auto flex shrink-0 items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] text-fg/66"><Icon name={a.mode === 'Online' ? 'message' : 'user'} size={12} /> {a.mode}</span>
                    <Status tone={stateMeta[a.state].tone}>{stateMeta[a.state].label}</Status>
                  </span>
                  <span className="w-[92px] shrink-0 text-right">{a.state !== 'done' && <Btn ghost interactive={interactive} onClick={() => advance(a.id)}>{stateMeta[a.state].action}</Btn>}</span>
                </li>
              ))}
            </ul>
          </div>
          <Panel title="Book an appointment">
            <p className="text-[11.5px] text-fg/66">Patient</p>
            <p className="mb-3 text-[13px] font-medium">Mulu Desta · MRN 004812</p>
            <p className="mb-1.5 text-[11.5px] text-fg/66">Doctor</p>
            <div className="flex flex-col gap-1.5">
              {doctors.map((d) => (
                <button key={d.name} type="button" tabIndex={interactive ? 0 : -1} onClick={() => setBook({ ...book, doctor: d.name })} className={cn('rounded-lg border px-3 py-2 text-left text-[12px] transition', book.doctor === d.name ? 'border-[color:var(--hue)] bg-fg/[0.04]' : 'border-fg/[0.1] hover:bg-fg/[0.03]')}>
                  <span className="block text-fg/90">{d.name}</span><span className="block text-[11px] text-fg/64">{d.dept} · {etb(d.fee)}</span>
                </button>
              ))}
            </div>
            <p className="mb-1.5 mt-3 text-[11.5px] text-fg/66">Time</p>
            <div className="flex flex-wrap gap-1.5">
              {slots.map((s) => (
                <button key={s} type="button" tabIndex={interactive ? 0 : -1} onClick={() => setBook({ ...book, slot: s })} className={cn('rounded-md border px-2 py-1 font-mono text-[11px]', book.slot === s ? 'border-[color:var(--hue)] bg-fg/[0.05] text-fg' : 'border-fg/[0.12] text-fg/72')}>{s}</button>
              ))}
            </div>
            <div className="mt-3"><Seg options={['In person', 'Online']} value={book.mode} onChange={(mode) => setBook({ ...book, mode })} interactive={interactive} /></div>
            <div className="mt-4"><Btn hue={HUE} interactive={interactive} onClick={doBook}><Icon name="check" size={13} /> Book · {etb(fee)}</Btn></div>
          </Panel>
        </div>
      )}

      {view === 'consult' && (
        <div className="grid h-full grid-cols-[1fr_310px] gap-4">
          <div className="flex min-h-0 flex-col rounded-xl border border-fg/[0.09]">
            <div className="flex items-center gap-3 border-b border-fg/[0.09] px-4 py-3">
              <Avatar name="Hana Girma" color="#0a6e45" />
              <div><p className="text-[13px] font-medium">Hana Girma <span className="font-normal text-fg/64">for her daughter Liya, 6 y</span></p><p className="text-[11px] text-fg/64">Online consultation · Paediatrics · Dr. Meron Haile</p></div>
              <span className="ml-auto flex gap-1.5">
                <Btn ghost interactive={interactive}><Icon name="phone" size={12} /> Voice</Btn>
                <Btn ghost interactive={interactive}><Icon name="play" size={12} /> Video</Btn>
              </span>
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden px-4 py-3">
              {msgs.slice(-6).map((m, i) => (
                <div key={i} className={cn('max-w-[78%] rounded-2xl px-3 py-2 text-[12.5px]', m.from === 'doctor' ? 'self-end bg-[#0e7490] text-white' : 'self-start bg-fg/[0.05] text-fg/88')}>
                  {m.text}
                  <span className={cn('mt-0.5 block text-right text-[10px]', m.from === 'doctor' ? 'text-white' : 'text-fg/60')}>{m.time}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 border-t border-fg/[0.09] px-4 py-3">
              {quick.map((q) => (
                <button key={q} type="button" tabIndex={interactive ? 0 : -1} onClick={() => send(q)} className="rounded-full border border-fg/[0.12] px-2.5 py-1 text-[11.5px] text-fg/78 hover:bg-fg/[0.05]">{q}</button>
              ))}
            </div>
          </div>
          <Panel title="e-Prescription" className="flex flex-col">
            <p className="text-[11.5px] text-fg/66">Liya Girma · 6 y · 21 kg · Allergies: none recorded</p>
            <p className="mb-1.5 mt-3 text-[11.5px] text-fg/66">Medicines</p>
            <ul className="flex flex-col gap-1.5">
              {drugs.filter((d) => ['d1', 'd2', 'd5'].includes(d.id)).map((d) => {
                const on = rxDraft.includes(d.id)
                return (
                  <li key={d.id}>
                    <button type="button" tabIndex={interactive ? 0 : -1} onClick={() => toggleDrug(d.id)} aria-pressed={on} className={cn('flex w-full items-start gap-2 rounded-lg border px-2.5 py-2 text-left transition', on ? 'border-[color:var(--hue)] bg-fg/[0.04]' : 'border-fg/[0.1] hover:bg-fg/[0.03]')}>
                      <span className={cn('mt-0.5 grid size-4 shrink-0 place-items-center rounded border', on ? 'border-transparent text-white' : 'border-fg/25')} style={on ? { background: HUE } : undefined}>{on && <Icon name="check" size={11} />}</span>
                      <span><span className="block text-[12px] text-fg/90">{d.name}</span><span className="block text-[11px] text-fg/64">{d.dose}</span></span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <div className="mt-auto pt-4">
              {rxSent ? <Status tone="green">Sent to pharmacy · delivery today</Status> : <Btn hue={HUE} interactive={interactive} onClick={sendRx}><Icon name="send" size={13} /> Send to pharmacy</Btn>}
              <p className="mt-2 text-[11px] text-fg/62">The pharmacist checks doses against the patient's weight and allergies before dispensing.</p>
            </div>
          </Panel>
        </div>
      )}

      {view === 'patients' && (
        <div className="grid h-full grid-cols-[1fr_1fr] gap-4">
          <div className="flex min-h-0 flex-col gap-3">
            <PageTitle title="Kebede Alemu" sub="MRN 003377 · male · 58 y · 0911 40 22 18 · insurance: CBHI" />
            <div className="grid grid-cols-4 gap-2">
              {[['Blood pressure', '148/92', 'amber'], ['Pulse', '78 bpm', 'green'], ['Glucose (fasting)', '9.1 mmol/L', 'amber'], ['BMI', '29.4', 'amber']].map(([k, v, t]) => (
                <div key={k} className="rounded-xl border border-fg/[0.09] p-3">
                  <p className="text-[11px] text-fg/64">{k}</p>
                  <p className={cn('mt-1 text-[15px] font-semibold tabular-nums', t === 'amber' ? 'text-[#8a5208]' : 'text-[#0a6e45]')}>{v}</p>
                </div>
              ))}
            </div>
            <Panel title="Conditions & allergies">
              <div className="flex flex-wrap gap-1.5">
                <Status tone="amber">Type 2 diabetes · since 2019</Status>
                <Status tone="amber">Hypertension · since 2021</Status>
                <Status tone="red">Allergy: penicillin</Status>
              </div>
            </Panel>
            <Panel title="Current medication">
              <ul className="flex flex-col gap-1.5 text-[12px]">
                <li className="flex justify-between"><span className="text-fg/88">Metformin 500 mg</span><span className="text-fg/64">twice a day</span></li>
                <li className="flex justify-between"><span className="text-fg/88">Amlodipine 5 mg</span><span className="text-fg/64">once a day</span></li>
              </ul>
            </Panel>
          </div>
          <div className="flex min-h-0 flex-col gap-3">
            <Panel title="Lab results">
              <table className="w-full text-left text-[12px]">
                <thead className="text-[10.5px] uppercase tracking-wide text-fg/62"><tr>{['Test', 'Result', 'Range', 'Date'].map((h) => <th key={h} className="pb-1.5 font-medium">{h}</th>)}</tr></thead>
                <tbody>
                  {[['HbA1c', '7.8%', '< 7%', '2 Dec', true], ['Creatinine', '0.9 mg/dL', '0.7–1.3', '2 Dec', false], ['LDL cholesterol', '141 mg/dL', '< 100', '2 Dec', true], ['Potassium', '4.2 mmol/L', '3.5–5.1', '2 Dec', false]].map(([t, r, g, d, high]) => (
                    <tr key={String(t)} className="border-t border-fg/[0.07]">
                      <td className="py-1.5 text-fg/88">{t}</td>
                      <td className={cn('tabular-nums', high ? 'font-medium text-[#a82727]' : 'text-fg/82')}>{r}</td>
                      <td className="text-fg/64">{g}</td>
                      <td className="text-fg/64">{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Panel>
            <Panel title="Visit history" className="flex-1">
              <ul className="flex flex-col gap-2.5 text-[12px]">
                {[['Today', 'Dr. Yared Bekele', 'Diabetes & BP review · in person'], ['2 Dec', 'Laboratory', 'HbA1c, lipids, kidney function'], ['14 Oct', 'Dr. Yared Bekele', 'Online follow-up · dose unchanged'], ['8 Jul', 'Dr. Samuel Abebe', 'Cardiology · ECG normal']].map(([d, w, n]) => (
                  <li key={d + n} className="flex gap-3"><span className="w-12 shrink-0 font-mono text-[11px] text-fg/62">{d}</span><span><span className="block text-fg/88">{n}</span><span className="block text-[11px] text-fg/64">{w}</span></span></li>
                ))}
              </ul>
            </Panel>
          </div>
        </div>
      )}

      {view === 'pharmacy' && (
        <div className="grid h-full grid-cols-[1.15fr_1fr] gap-4">
          <div className="flex min-h-0 flex-col">
            <PageTitle title="Prescription queue" sub="From the clinic and online consultations" actions={<Seg options={['All', 'To prepare', 'Ready', 'Done']} value={rxFilter} onChange={setRxFilter} interactive={interactive} />} />
            <ul className="flex flex-col gap-2">
              {shownRx.map((r) => (
                <li key={r.id} className={cn('rounded-xl border border-fg/[0.09] px-4 py-3', r.state === 'collected' && 'bg-fg/[0.035]')}>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-fg/62">{r.id}</span>
                    <span className="text-[12.5px] font-medium text-fg/90">{r.patient}</span>
                    {r.fromOnline && <Status tone="violet">Online consult</Status>}
                    <span className="ml-auto">{r.state === 'new' ? <Status tone="blue">To prepare</Status> : r.state === 'ready' ? <Status tone="amber">Ready · {r.delivery}</Status> : <Status tone="green">{r.delivery === 'Delivery' ? 'Delivered' : 'Collected'}</Status>}</span>
                  </div>
                  <p className="mt-1 text-[11.5px] text-fg/66">{r.items.join(' · ')} · {r.doctor}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[12px] tabular-nums text-fg/82">{etb(r.total)}</span>
                    {r.state !== 'collected' && <Btn hue={r.state === 'new' ? HUE : undefined} ghost={r.state !== 'new'} interactive={interactive} onClick={() => dispense(r.id)}>{r.state === 'new' ? <><Icon name="check" size={12} /> Verify & prepare</> : r.delivery === 'Delivery' ? 'Mark delivered' : 'Mark collected'}</Btn>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <Panel title="Pharmacy stock">
            <ul>
              {drugs.map((d) => {
                const low = d.stock < d.min
                return (
                  <li key={d.id} className="flex items-center gap-2 border-t border-fg/[0.08] py-2.5 first:border-0">
                    <div className="min-w-0">
                      <p className="truncate text-[12px] text-fg/90">{d.name}</p>
                      <p className="text-[11px] text-fg/64">Expires {d.expiry} · min {d.min}</p>
                    </div>
                    <span className={cn('ml-auto shrink-0 text-[12px] tabular-nums', low ? 'font-medium text-[#a82727]' : 'text-fg/82')}>{d.stock}</span>
                    <span className="w-[86px] shrink-0 text-right">{low && (ordered.includes(d.id) ? <Status tone="blue">Ordered</Status> : <Btn ghost interactive={interactive} onClick={() => reorder(d.id)}>Reorder</Btn>)}</span>
                  </li>
                )
              })}
            </ul>
          </Panel>
        </div>
      )}
    </AppShell>
  )
}
