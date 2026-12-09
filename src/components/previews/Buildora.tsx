import { useState, type FormEvent } from 'react'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import type { PreviewProps, View } from './kit'

export const buildoraViews: View[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'work', label: 'Case studies', icon: 'layers' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
]

const INK = '#16140f'
const STONE = '#efe9df'
const BRONZE = '#8a5622'

/** Architectural line illustration used as hero/case imagery. */
function Structure({ variant = 0, className }: { variant?: number; className?: string }) {
  const towers = [
    [[40, 150, 60, 210], [110, 90, 70, 270], [190, 130, 50, 230], [250, 60, 80, 300], [340, 120, 60, 240]],
    [[30, 200, 120, 160], [160, 110, 90, 250], [260, 170, 140, 190]],
    [[60, 120, 50, 240], [120, 40, 40, 320], [170, 100, 120, 260], [300, 150, 70, 210]],
  ][variant % 3]
  return (
    <svg viewBox="0 0 420 360" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`b-sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9cfbf" />
          <stop offset="1" stopColor="#efe9df" />
        </linearGradient>
      </defs>
      <rect width="420" height="360" fill={`url(#b-sky-${variant})`} />
      <circle cx="330" cy="80" r="34" fill="#e8c9a0" opacity=".7" />
      {towers.map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill={i % 2 ? '#2a261e' : '#3a342a'} />
          {Array.from({ length: Math.floor(h / 22) }, (_, r) => (
            <line key={r} x1={x + 6} x2={x + w - 6} y1={y + 14 + r * 22} y2={y + 14 + r * 22} stroke="#8a5622" strokeOpacity=".35" />
          ))}
          <line x1={x + w / 2} x2={x + w / 2} y1={y} y2={y + h} stroke="#efe9df" strokeOpacity=".08" />
        </g>
      ))}
      <rect y="330" width="420" height="30" fill="#16140f" />
    </svg>
  )
}

const cases = [
  { title: 'Smart grid substation retrofit', client: 'Regional utility', sector: 'Energy', year: '2026', v: 0 },
  { title: 'Automated logistics hub', client: 'Freight operator', sector: 'Logistics', year: '2025', v: 1 },
  { title: 'Hospital campus digital twin', client: 'Healthcare group', sector: 'Healthcare', year: '2025', v: 2 },
  { title: 'Rail depot sensor network', client: 'Transit authority', sector: 'Transport', year: '2024', v: 1 },
  { title: 'Net-zero office campus', client: 'Real estate fund', sector: 'Energy', year: '2024', v: 0 },
  { title: 'Cold-chain warehouse controls', client: 'Food distributor', sector: 'Logistics', year: '2023', v: 2 },
]
const sectors = ['All', 'Energy', 'Logistics', 'Healthcare', 'Transport']

export function BuildoraPreview({ view = 'home', onViewChange, interactive }: PreviewProps) {
  const [sector, setSector] = useState('All')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const t = interactive ? 0 : -1

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (form.name.trim().length < 2) errs.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email.'
    if (form.message.trim().length < 10) errs.message = 'Tell us a little more (10+ characters).'
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  const nav = (
    <div className="flex h-[68px] shrink-0 items-center px-12" style={{ color: INK }}>
      <button type="button" tabIndex={t} onClick={() => onViewChange?.('home')} className="flex items-center gap-2 text-[18px] font-semibold tracking-[-0.03em]">
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21V9l9-6 9 6v12h-6v-7H9v7H3Z" fill={INK} /></svg>
        Buildora
      </button>
      <nav className="ml-14 flex gap-8 text-[13px]" aria-label="Buildora navigation">
        {[['Solutions', 'home'], ['Case studies', 'work'], ['Company', 'home'], ['Careers', 'home']].map(([l, v]) => (
          <button key={l} type="button" tabIndex={t} onClick={() => onViewChange?.(v)} className={cn('transition-opacity hover:opacity-100', (v === view && l !== 'Company' && l !== 'Careers') ? 'opacity-100' : 'opacity-75')}>
            {l}
          </button>
        ))}
      </nav>
      <button type="button" tabIndex={t} onClick={() => onViewChange?.('contact')} className="ml-auto rounded-full px-5 py-2.5 text-[12.5px] font-medium text-[#efe9df]" style={{ background: INK }}>
        Start a project
      </button>
    </div>
  )

  return (
    <div className="flex h-full w-full flex-col overflow-hidden" style={{ background: STONE, color: INK }}>
      {nav}
      {view === 'home' && (
        <div className="flex-1 px-12">
          <div className="grid grid-cols-[1.15fr_1fr] gap-10 pt-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: BRONZE }}>Infrastructure · Engineering · Technology</p>
              <h4 className="mt-5 text-[74px] font-medium leading-[0.95] tracking-[-0.055em]">
                We build the<br />systems cities<br /><span className="italic" style={{ fontFamily: 'Georgia, serif', color: BRONZE }}>run on.</span>
              </h4>
              <p className="mt-6 max-w-[440px] text-[15px] leading-relaxed opacity-65">
                Buildora designs and delivers smart infrastructure — from energy grids to logistics hubs — engineered for performance and built to last decades.
              </p>
              <div className="mt-8 flex items-center gap-5">
                <span className="flex items-center gap-2 rounded-full px-6 py-3 text-[13px] font-medium text-[#efe9df]" style={{ background: INK }}>Explore solutions <Icon name="arrowRight" size={14} /></span>
                <button type="button" tabIndex={t} onClick={() => onViewChange?.('work')} className="text-[13px] font-medium underline decoration-1 underline-offset-4">View case studies</button>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[28px]">
              <Structure variant={0} className="h-[400px] w-full object-cover" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-[#efe9df]/90 px-4 py-3 backdrop-blur">
                <div>
                  <p className="text-[11px] opacity-75">Featured project</p>
                  <p className="text-[13.5px] font-medium">Smart grid substation retrofit</p>
                </div>
                <span className="grid size-9 place-items-center rounded-full" style={{ background: INK, color: STONE }}><Icon name="arrowUpRight" size={15} /></span>
              </div>
            </div>
          </div>
          <div className="mt-9 grid grid-cols-4 border-t border-black/10 pt-6">
            {[['140+', 'Projects delivered'], ['12', 'Countries'], ['38%', 'Average energy saving'], ['24/7', 'Operations support']].map(([v, l]) => (
              <div key={l}>
                <p className="text-[34px] font-medium tracking-[-0.04em]">{v}</p>
                <p className="mt-1 text-[12.5px] opacity-75">{l}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 font-mono text-[10px] opacity-70">Fictional company · illustrative figures</p>
        </div>
      )}

      {view === 'work' && (
        <div className="flex-1 px-12 pt-4">
          <div className="flex items-end justify-between">
            <h4 className="text-[52px] font-medium leading-none tracking-[-0.05em]">Case studies</h4>
            <div className="flex gap-2" role="tablist" aria-label="Filter case studies">
              {sectors.map((s) => (
                <button
                  key={s}
                  type="button"
                  role="tab"
                  aria-selected={sector === s}
                  tabIndex={t}
                  onClick={() => setSector(s)}
                  className={cn('rounded-full px-4 py-2 text-[12.5px] transition', sector === s ? 'text-[#efe9df]' : 'ring-1 ring-black/15 hover:ring-black/40')}
                  style={sector === s ? { background: INK } : undefined}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-5">
            {cases
              .filter((c) => sector === 'All' || c.sector === sector)
              .map((c) => (
                <article key={c.title} className="group">
                  <div className="overflow-hidden rounded-2xl">
                    <Structure variant={c.v} className="h-[220px] w-full transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <div className="mt-3 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] opacity-75">
                    <span>{c.sector}</span>·<span>{c.year}</span>
                  </div>
                  <p className="mt-1.5 text-[16px] font-medium tracking-[-0.02em]">{c.title}</p>
                  <p className="text-[12.5px] opacity-75">{c.client}</p>
                </article>
              ))}
          </div>
        </div>
      )}

      {view === 'contact' && (
        <div className="grid flex-1 grid-cols-2 gap-16 px-12 pt-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: BRONZE }}>Contact</p>
            <h4 className="mt-4 text-[60px] font-medium leading-[0.98] tracking-[-0.05em]">Let’s talk about<br />your next project.</h4>
            <p className="mt-6 max-w-[380px] text-[14.5px] leading-relaxed opacity-75">Tell us about your goals. A senior engineer will reply within two working days.</p>
            <div className="mt-10 space-y-4 text-[13px]">
              <p className="flex items-center gap-3"><Icon name="mail" size={16} /> hello@buildora.example</p>
              <p className="flex items-center gap-3"><Icon name="mapPin" size={16} /> Milan · Munich · Rotterdam</p>
            </div>
          </div>
          <form onSubmit={submit} noValidate className="rounded-[24px] bg-white/60 p-8 ring-1 ring-black/5">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <span className="grid size-14 place-items-center rounded-full text-[#efe9df]" style={{ background: INK }}><Icon name="check" size={24} /></span>
                <p className="mt-5 text-[20px] font-medium tracking-tight">Thanks, {form.name.split(' ')[0]}.</p>
                <p className="mt-2 text-[13px] opacity-75">Demo only — in production this routes to the sales CRM.</p>
                <button type="button" tabIndex={t} onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }) }} className="mt-6 text-[13px] underline underline-offset-4">Send another</button>
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                {(['name', 'email', 'message'] as const).map((f) => (
                  <div key={f}>
                    <label htmlFor={`b-${f}`} className="text-[12px] font-medium capitalize opacity-70">{f === 'message' ? 'Project details' : f}</label>
                    {f === 'message' ? (
                      <textarea
                        id={`b-${f}`}
                        tabIndex={t}
                        rows={4}
                        value={form[f]}
                        onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                        aria-invalid={!!errors[f]}
                        className="mt-1.5 w-full resize-none border-b border-black/20 bg-transparent py-2 text-[14px] focus:border-black focus:outline-none"
                      />
                    ) : (
                      <input
                        id={`b-${f}`}
                        tabIndex={t}
                        type={f === 'email' ? 'email' : 'text'}
                        value={form[f]}
                        onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                        aria-invalid={!!errors[f]}
                        className="mt-1.5 w-full border-b border-black/20 bg-transparent py-2 text-[14px] focus:border-black focus:outline-none"
                      />
                    )}
                    {errors[f] && <p className="mt-1.5 text-[11.5px] text-[#b3402f]">{errors[f]}</p>}
                  </div>
                ))}
                <button type="submit" tabIndex={t} className="mt-2 flex items-center justify-center gap-2 rounded-full py-3.5 text-[13px] font-medium text-[#efe9df]" style={{ background: INK }}>
                  Send enquiry <Icon name="arrowRight" size={14} />
                </button>
              </div>
            )}
          </form>
        </div>
      )}
    </div>
  )
}
