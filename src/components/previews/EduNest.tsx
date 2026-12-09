import { useState } from 'react'
import { BarChart } from '@/components/charts/Charts'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Avatar, Btn, Kpi, PageTitle, Panel, Seg, Status, etb, type PreviewProps, type View } from './kit'

const HUE = '#6d28d9'

export const eduViews: View[] = [
  { id: 'overview', label: 'Overview', icon: 'home' },
  { id: 'classroom', label: 'Online classroom', icon: 'play' },
  { id: 'gradebook', label: 'Gradebook', icon: 'book' },
  { id: 'fees', label: 'Fees & parents', icon: 'card' },
]

const lessons = [
  { id: 'l1', time: '08:30', subject: 'Mathematics', grade: 'Grade 9A', teacher: 'Mr. Dawit Alemu', state: 'done' as const, joined: 38, size: 40 },
  { id: 'l2', time: '10:00', subject: 'Biology', grade: 'Grade 10B', teacher: 'Ms. Hiwot Tesfaye', state: 'live' as const, joined: 33, size: 36 },
  { id: 'l3', time: '11:30', subject: 'English', grade: 'Grade 9A', teacher: 'Ms. Selam Bekele', state: 'next' as const, joined: 0, size: 40 },
  { id: 'l4', time: '14:00', subject: 'Physics', grade: 'Grade 11A', teacher: 'Mr. Yonas Girma', state: 'next' as const, joined: 0, size: 32 },
]

type Sub = { id: string; name: string; at: string; score: number | null; color: string }
const initialSubs: Sub[] = [
  { id: 's1', name: 'Abel Tadesse', at: 'Mon 18:20', score: 18, color: '#2c49d8' },
  { id: 's2', name: 'Bethlehem Kassa', at: 'Mon 20:05', score: null, color: '#be185d' },
  { id: 's3', name: 'Kidus Haile', at: 'Tue 07:40', score: null, color: '#0a6e45' },
  { id: 's4', name: 'Liya Mekonnen', at: 'Tue 09:12', score: 16, color: '#b45309' },
  { id: 's5', name: 'Nahom Wolde', at: 'Late · Tue 22:30', score: null, color: '#5b6271' },
]

type Student = { id: string; name: string; marks: number[]; color: string }
const tests = ['Quiz 1', 'Mid-term', 'Project', 'Quiz 2']
const weights = [0.15, 0.35, 0.25, 0.25]
const initialStudents: Student[] = [
  { id: 'ST-901', name: 'Abel Tadesse', marks: [82, 76, 90, 85], color: '#2c49d8' },
  { id: 'ST-902', name: 'Bethlehem Kassa', marks: [91, 88, 94, 90], color: '#be185d' },
  { id: 'ST-903', name: 'Kidus Haile', marks: [64, 58, 70, 61], color: '#0a6e45' },
  { id: 'ST-904', name: 'Liya Mekonnen', marks: [77, 81, 85, 79], color: '#b45309' },
  { id: 'ST-905', name: 'Nahom Wolde', marks: [48, 52, 60, 45], color: '#5b6271' },
  { id: 'ST-906', name: 'Ruth Assefa', marks: [88, 84, 80, 92], color: '#6236d8' },
]
const avg = (m: number[]) => Math.round(m.reduce((s, v, i) => s + v * weights[i], 0))
const letter = (a: number) => (a >= 85 ? 'A' : a >= 75 ? 'B' : a >= 60 ? 'C' : a >= 50 ? 'D' : 'F')

type Fee = { id: string; student: string; parent: string; grade: string; due: number; paid: number; channel: 'SMS' | 'Telegram' }
const initialFees: Fee[] = [
  { id: 'F-1', student: 'Abel Tadesse', parent: 'Tadesse Abebe', grade: '9A', due: 4500, paid: 4500, channel: 'Telegram' },
  { id: 'F-2', student: 'Kidus Haile', parent: 'Meseret Ayele', grade: '9A', due: 4500, paid: 2000, channel: 'SMS' },
  { id: 'F-3', student: 'Nahom Wolde', parent: 'Wolde Gebre', grade: '9A', due: 4500, paid: 0, channel: 'SMS' },
  { id: 'F-4', student: 'Ruth Assefa', parent: 'Assefa Lemma', grade: '10B', due: 5200, paid: 5200, channel: 'Telegram' },
  { id: 'F-5', student: 'Liya Mekonnen', parent: 'Tigist Hailu', grade: '9A', due: 4500, paid: 0, channel: 'Telegram' },
]

export function EduNestPreview({ view = 'overview', onViewChange, interactive }: PreviewProps) {
  const [subs, setSubs] = useState(initialSubs)
  const [students, setStudents] = useState(initialStudents)
  const [fees, setFees] = useState(initialFees)
  const [sent, setSent] = useState<string[]>([])
  const [feeFilter, setFeeFilter] = useState('All')
  const [published, setPublished] = useState(false)
  const [announce, setAnnounce] = useState('')

  const grade = (id: string, score: number) => {
    setSubs((all) => all.map((s) => (s.id === id ? { ...s, score } : s)))
    const s = subs.find((x) => x.id === id)
    if (s) setAnnounce(`${s.name} graded ${score} out of 20`)
  }
  const bump = (id: string, t: number, d: number) => {
    setStudents((all) => all.map((s) => (s.id === id ? { ...s, marks: s.marks.map((m, i) => (i === t ? Math.max(0, Math.min(100, m + d)) : m)) } : s)))
    setPublished(false)
  }
  const pay = (id: string) => {
    setFees((all) => all.map((f) => (f.id === id ? { ...f, paid: f.due } : f)))
    const f = fees.find((x) => x.id === id)
    if (f) setAnnounce(`Payment recorded for ${f.student}`)
  }
  const remind = (id: string) => {
    setSent((s) => [...s, id])
    const f = fees.find((x) => x.id === id)
    if (f) setAnnounce(`Fee reminder sent to ${f.parent} by ${f.channel}`)
  }

  const graded = subs.filter((s) => s.score !== null).length
  const collected = fees.reduce((s, f) => s + f.paid, 0)
  const outstanding = fees.reduce((s, f) => s + f.due - f.paid, 0)
  const feeState = (f: Fee) => (f.paid >= f.due ? 'Paid' : f.paid > 0 ? 'Partial' : 'Unpaid')
  const shownFees = fees.filter((f) => feeFilter === 'All' || feeState(f) === feeFilter)

  return (
    <AppShell brand="EduNest" hue={HUE} views={eduViews} active={view} onNav={onViewChange} interactive={interactive} user="MA" search="Search students, classes, parents…" extraNav={[{ label: 'Timetable', icon: 'calendar' }, { label: 'Teachers', icon: 'users' }]}>
      <p className="sr-only" aria-live="polite">{announce}</p>

      {view === 'overview' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="Bright Future Academy" sub="Term 2 · week 6 · Addis Ababa · demo data" actions={<Btn hue={HUE} interactive={interactive} onClick={() => onViewChange?.('classroom')}><Icon name="play" size={13} /> Open classroom</Btn>} />
          <div className="grid grid-cols-4 gap-3">
            <Kpi label="Students enrolled" value="642" delta={4} />
            <Kpi label="Attendance today" value="94%" delta={2} />
            <Kpi label="Assignments to grade" value={String(subs.length - graded)} />
            <Kpi label="Fees outstanding · 9A, 10B" value={etb(outstanding)} />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[1fr_1.1fr] gap-3">
            <Panel title="Today's online lessons">
              <ul>
                {lessons.map((l) => (
                  <li key={l.id} className="flex items-center gap-3 border-t border-fg/[0.08] py-2.5 first:border-0">
                    <span className="w-11 font-mono text-[11.5px] text-fg/66">{l.time}</span>
                    <div className="min-w-0">
                      <p className="text-[12.5px] text-fg/90">{l.subject} · {l.grade}</p>
                      <p className="text-[11px] text-fg/64">{l.teacher}</p>
                    </div>
                    <span className="ml-auto">
                      {l.state === 'live' ? <Status tone="red">Live · {l.joined}/{l.size}</Status> : l.state === 'done' ? <Status tone="gray">Recorded</Status> : <Status tone="blue">Upcoming</Status>}
                    </span>
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel title="Attendance by grade · this week">
              <div className="h-[170px]"><BarChart data={[96, 93, 91, 95, 88, 90]} color={HUE} height={170} highlight={4} /></div>
              <div className="mt-1 grid grid-cols-6 text-center font-mono text-[10px] text-fg/62">
                {['G7', 'G8', 'G9', 'G10', 'G11', 'G12'].map((g) => <span key={g}>{g}</span>)}
              </div>
              <p className="mt-3 rounded-lg bg-fg/[0.04] px-3 py-2 text-[11.5px] text-fg/72">Grade 11 attendance is down 5% this week. Parents of students absent 3+ days were notified automatically.</p>
            </Panel>
          </div>
        </div>
      )}

      {view === 'classroom' && (
        <div className="grid h-full grid-cols-[1.15fr_1fr] gap-4">
          <div className="flex min-h-0 flex-col">
            <PageTitle title="Biology · Grade 10B" sub="Ms. Hiwot Tesfaye · live lesson · 33 of 36 students joined" />
            <div className="relative grid flex-1 place-items-center overflow-hidden rounded-xl bg-[#1d1530] text-white">
              <div className="text-center">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/70">Shared slide 7 of 18</p>
                <p className="mt-2 text-[22px] font-semibold">Photosynthesis: the light reactions</p>
                <p className="mt-1 text-[12.5px] text-white/80">Chlorophyll · ATP · NADPH · O₂</p>
              </div>
              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-[#c62f2f] px-2 py-0.5 text-[11px] font-medium text-white"><span className="size-1.5 rounded-full bg-white" aria-hidden="true" />Live · 41:12</span>
              <div className="absolute bottom-3 right-3 flex gap-1.5">
                {['AT', 'BK', 'KH', 'LM'].map((n) => <span key={n} className="grid size-8 place-items-center rounded-lg bg-white/15 text-[10px] font-semibold">{n}</span>)}
                <span className="grid size-8 place-items-center rounded-lg bg-white/15 text-[10px]">+29</span>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <Btn ghost interactive={interactive}><Icon name="users" size={13} /> Take attendance</Btn>
              <Btn ghost interactive={interactive}><Icon name="download" size={13} /> Save recording</Btn>
            </div>
          </div>
          <Panel title="Assignment · Plant cell diagram (out of 20)" action={<span className="text-[11px] text-fg/62">{graded}/{subs.length} graded</span>}>
            <ul>
              {subs.map((s) => (
                <li key={s.id} className="flex items-center gap-2.5 border-t border-fg/[0.08] py-2.5 first:border-0">
                  <Avatar name={s.name} color={s.color} />
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] text-fg/90">{s.name}</p>
                    <p className={cn('text-[11px]', s.at.startsWith('Late') ? 'text-[#a82727]' : 'text-fg/64')}>Submitted {s.at}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    {s.score !== null ? (
                      <Status tone="green">{s.score}/20</Status>
                    ) : (
                      [14, 17, 20].map((v) => (
                        <button key={v} type="button" tabIndex={interactive ? 0 : -1} onClick={() => grade(s.id, v)} className="rounded-md border border-fg/[0.12] px-2 py-1 font-mono text-[11px] text-fg/78 hover:bg-fg/[0.05]" aria-label={`Give ${s.name} ${v} out of 20`}>
                          {v}
                        </button>
                      ))
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11.5px] text-fg/64">Grades flow into the gradebook and students see feedback in their app.</p>
          </Panel>
        </div>
      )}

      {view === 'gradebook' && (
        <div className="flex h-full flex-col">
          <PageTitle
            title="Gradebook · Grade 9A Mathematics"
            sub="Weighted average: quizzes 15% + 25%, mid-term 35%, project 25%"
            actions={<Btn hue={HUE} interactive={interactive} onClick={() => { setPublished(true); setAnnounce('Report cards published to parents') }}><Icon name={published ? 'check' : 'send'} size={13} /> {published ? 'Published to parents' : 'Publish report cards'}</Btn>}
          />
          <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-fg/[0.09]">
            <table className="w-full text-left text-[12.5px]">
              <thead className="bg-fg/[0.03] text-[11px] uppercase tracking-wide text-fg/62">
                <tr>
                  {['Student', ...tests, 'Average', 'Grade'].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {students.map((s) => {
                  const a = avg(s.marks)
                  const l = letter(a)
                  return (
                    <tr key={s.id} className="border-t border-fg/[0.07]">
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-2.5"><Avatar name={s.name} color={s.color} /><span className="text-fg/90">{s.name}</span></div>
                      </td>
                      {s.marks.map((m, t) => (
                        <td key={t} className="px-4">
                          <span className="inline-flex items-center gap-1">
                            <button type="button" tabIndex={interactive ? 0 : -1} onClick={() => bump(s.id, t, -1)} className="grid size-5 place-items-center rounded text-fg/60 hover:bg-fg/[0.06]" aria-label={`Lower ${s.name} ${tests[t]}`}><Icon name="minus" size={11} /></button>
                            <span className="w-6 text-center tabular-nums text-fg/86">{m}</span>
                            <button type="button" tabIndex={interactive ? 0 : -1} onClick={() => bump(s.id, t, 1)} className="grid size-5 place-items-center rounded text-fg/60 hover:bg-fg/[0.06]" aria-label={`Raise ${s.name} ${tests[t]}`}><Icon name="plus" size={11} /></button>
                          </span>
                        </td>
                      ))}
                      <td className="px-4 font-semibold tabular-nums">{a}</td>
                      <td className="px-4"><Status tone={l === 'A' || l === 'B' ? 'green' : l === 'C' ? 'blue' : l === 'D' ? 'amber' : 'red'}>{l}</Status></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[11.5px] text-fg/64">Students below 50 are flagged for extra support and their parents get a meeting request.</p>
        </div>
      )}

      {view === 'fees' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="Fees & parents" sub="Term 2 tuition · Grades 9A and 10B · parents pay with Telebirr or CBE Birr and get receipts automatically" actions={<Seg options={['All', 'Paid', 'Partial', 'Unpaid']} value={feeFilter} onChange={setFeeFilter} interactive={interactive} />} />
          <div className="grid grid-cols-3 gap-3">
            <Kpi label="Collected this term" value={etb(collected)} delta={12} />
            <Kpi label="Outstanding" value={etb(outstanding)} />
            <Kpi label="Families fully paid" value={`${fees.filter((f) => f.paid >= f.due).length} of ${fees.length}`} />
          </div>
          <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-fg/[0.09]">
            <table className="w-full text-left text-[12.5px]">
              <thead className="bg-fg/[0.03] text-[11px] uppercase tracking-wide text-fg/62">
                <tr>
                  {['Student', 'Parent', 'Grade', 'Paid', 'Status', ''].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h || <span className="sr-only">Actions</span>}</th>)}
                </tr>
              </thead>
              <tbody>
                {shownFees.map((f) => {
                  const st = feeState(f)
                  return (
                    <tr key={f.id} className="border-t border-fg/[0.07]">
                      <td className="px-4 py-2.5 text-fg/90">{f.student}</td>
                      <td className="px-4 text-fg/78">{f.parent} <span className="text-[11px] text-fg/62">· {f.channel}</span></td>
                      <td className="px-4 text-fg/78">{f.grade}</td>
                      <td className="px-4 tabular-nums text-fg/86">{etb(f.paid)} <span className="text-fg/62">/ {etb(f.due)}</span></td>
                      <td className="px-4"><Status tone={st === 'Paid' ? 'green' : st === 'Partial' ? 'amber' : 'red'}>{st}</Status></td>
                      <td className="px-4 text-right">
                        {st !== 'Paid' && (
                          <span className="inline-flex gap-1.5">
                            <Btn ghost interactive={interactive} onClick={() => remind(f.id)}><Icon name={sent.includes(f.id) ? 'check' : 'message'} size={12} /> {sent.includes(f.id) ? 'Sent' : 'Remind'}</Btn>
                            <Btn hue={HUE} interactive={interactive} onClick={() => pay(f.id)}>Record payment</Btn>
                          </span>
                        )}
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
