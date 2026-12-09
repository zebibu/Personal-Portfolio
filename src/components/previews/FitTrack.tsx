import { useState, type ReactNode } from 'react'
import { BarChart, Ring, Sparkline } from '@/components/charts/Charts'
import { PhoneFrame } from '@/components/ui/Frames'
import { Icon, type IconName } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import type { PreviewProps, View } from './kit'

const LIME = '#c6f432'
const PINK = '#ff5c8a'
const CYAN = '#4fd6ff'

export const fittrackViews: View[] = [
  { id: 'onboarding', label: 'Onboarding', icon: 'sparkle' },
  { id: 'today', label: 'Today', icon: 'home' },
  { id: 'workouts', label: 'Workouts', icon: 'flame' },
  { id: 'progress', label: 'Progress', icon: 'chart' },
]

export const FIT_W = 1200
export const FIT_H = 760

function StatusBar() {
  return (
    <div className="flex h-11 items-end justify-between px-7 pb-1.5 text-[12px] font-semibold text-white">
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor" aria-hidden="true"><rect x="0" y="6" width="3" height="4" rx="1" /><rect x="4.5" y="4" width="3" height="6" rx="1" /><rect x="9" y="2" width="3" height="8" rx="1" /><rect x="13" y="0" width="3" height="10" rx="1" /></svg>
        <svg width="22" height="11" viewBox="0 0 22 11" fill="none" aria-hidden="true"><rect x=".5" y=".5" width="18" height="10" rx="3" stroke="currentColor" opacity=".5" /><rect x="2" y="2" width="14" height="7" rx="1.5" fill="currentColor" /><rect x="20" y="3.5" width="1.5" height="4" rx=".75" fill="currentColor" opacity=".5" /></svg>
      </span>
    </div>
  )
}

function TabBar({ active, onChange, t }: { active: string; onChange?: (id: string) => void; t: number }) {
  const tabs: { id: string; icon: IconName; label: string }[] = [
    { id: 'today', icon: 'home', label: 'Today' },
    { id: 'workouts', icon: 'flame', label: 'Workouts' },
    { id: 'progress', icon: 'chart', label: 'Progress' },
    { id: 'profile', icon: 'user', label: 'Profile' },
  ]
  return (
    <nav className="absolute inset-x-0 bottom-0 flex h-[74px] items-start justify-around border-t border-white/[0.06] bg-black/85 px-3 pt-2.5 backdrop-blur" aria-label="FitTrack tabs">
      {tabs.map((tb) => (
        <button
          key={tb.id}
          type="button"
          tabIndex={t}
          onClick={() => tb.id !== 'profile' && onChange?.(tb.id)}
          aria-current={active === tb.id ? 'page' : undefined}
          className={cn('flex flex-col items-center gap-1 text-[9.5px] font-medium', active === tb.id ? 'text-[#c6f432]' : 'text-white/58')}
        >
          <Icon name={tb.icon} size={20} />
          {tb.label}
        </button>
      ))}
    </nav>
  )
}

function Screen({ id, onChange, t, goal, setGoal }: { id: string; onChange?: (id: string) => void; t: number; goal: string; setGoal: (g: string) => void }) {
  if (id === 'onboarding') {
    return (
      <div className="flex h-full flex-col px-6 pb-8">
        <div className="mt-4 flex gap-1.5">{[1, 2, 3].map((i) => <span key={i} className={cn('h-1 flex-1 rounded-full', i <= 2 ? 'bg-[#c6f432]' : 'bg-white/15')} />)}</div>
        <p className="mt-8 text-[12px] font-medium text-[#c6f432]">Step 2 of 3</p>
        <h4 className="mt-2 text-[26px] font-semibold leading-[1.1] tracking-tight text-white">What’s your main goal?</h4>
        <p className="mt-2 text-[13px] text-white/50">We’ll personalise your daily targets. You can change this any time.</p>
        <div className="mt-6 flex flex-col gap-2.5">
          {[
            ['Move more every day', 'heart'],
            ['Build strength', 'bolt'],
            ['Lose weight', 'flame'],
            ['Train for a race', 'target'],
          ].map(([g, ic]) => (
            <button
              key={g}
              type="button"
              tabIndex={t}
              onClick={() => setGoal(g)}
              className={cn('flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-[14px] transition', goal === g ? 'border-[#c6f432] bg-[#c6f432]/10 text-white' : 'border-white/10 text-white/75')}
            >
              <Icon name={ic as IconName} size={18} style={{ color: goal === g ? LIME : undefined }} />
              {g}
              {goal === g && <Icon name="check" size={16} className="ml-auto text-[#c6f432]" />}
            </button>
          ))}
        </div>
        <button type="button" tabIndex={t} onClick={() => onChange?.('today')} className="mt-auto rounded-full bg-[#c6f432] py-3.5 text-[14px] font-semibold text-black">
          Continue
        </button>
      </div>
    )
  }

  if (id === 'today') {
    return (
      <div className="px-5 pb-24">
        <div className="mt-2 flex items-center justify-between">
          <div>
            <p className="text-[12px] text-white/60">Wednesday, 9 Dec</p>
            <h4 className="text-[24px] font-semibold tracking-tight text-white">Good morning, Sam</h4>
          </div>
          <span className="grid size-10 place-items-center rounded-full bg-white/10 text-[13px] font-semibold text-white">S</span>
        </div>
        <div className="mt-5 flex items-center gap-4 rounded-3xl bg-white/[0.05] p-4">
          <div className="relative size-[112px]">
            <div className="absolute inset-0"><Ring value={0.78} color={PINK} size={112} thickness={11} track="rgba(255,92,138,0.15)" /></div>
            <div className="absolute inset-[14px]"><Ring value={0.62} color={LIME} size={84} thickness={11} track="rgba(198,244,50,0.15)" /></div>
            <div className="absolute inset-[28px]"><Ring value={0.9} color={CYAN} size={56} thickness={11} track="rgba(79,214,255,0.15)" /></div>
          </div>
          <dl className="flex flex-col gap-2 text-[12px]">
            <div><dt className="text-white/60">Move</dt><dd className="font-semibold text-white"><span style={{ color: PINK }}>468</span>/600 kcal</dd></div>
            <div><dt className="text-white/60">Exercise</dt><dd className="font-semibold text-white"><span style={{ color: LIME }}>19</span>/30 min</dd></div>
            <div><dt className="text-white/60">Steps</dt><dd className="font-semibold text-white"><span style={{ color: CYAN }}>8,940</span>/10k</dd></div>
          </dl>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-3xl bg-white/[0.05] p-4">
            <p className="flex items-center gap-1.5 text-[12px] text-white/50"><Icon name="heart" size={13} style={{ color: PINK }} /> Heart rate</p>
            <p className="mt-1 text-[22px] font-semibold text-white">72 <span className="text-[12px] text-white/58">bpm</span></p>
            <div className="mt-1"><Sparkline data={[68, 72, 70, 75, 82, 78, 74, 72, 71, 72]} color={PINK} /></div>
          </div>
          <div className="rounded-3xl bg-white/[0.05] p-4">
            <p className="flex items-center gap-1.5 text-[12px] text-white/50"><Icon name="flame" size={13} style={{ color: LIME }} /> Streak</p>
            <p className="mt-1 text-[22px] font-semibold text-white">12 <span className="text-[12px] text-white/58">days</span></p>
            <div className="mt-2 flex gap-1">{Array.from({ length: 7 }, (_, i) => <span key={i} className="h-5 flex-1 rounded-md" style={{ background: i < 6 ? LIME : 'rgba(255,255,255,0.1)', opacity: i < 6 ? 0.4 + i * 0.1 : 1 }} />)}</div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-3xl bg-[#c6f432] p-4 text-black">
          <span className="grid size-11 place-items-center rounded-2xl bg-black/10"><Icon name="play" size={18} fill="currentColor" /></span>
          <div>
            <p className="text-[11.5px] font-medium opacity-60">Up next · 25 min</p>
            <p className="text-[15px] font-semibold">Upper body strength</p>
          </div>
          <Icon name="arrowRight" size={18} className="ml-auto" />
        </div>
      </div>
    )
  }

  if (id === 'workouts') {
    return (
      <div className="px-5 pb-24">
        <h4 className="mt-2 text-[24px] font-semibold tracking-tight text-white">This week</h4>
        <div className="mt-4 flex justify-between">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <span className="text-[11px] text-white/58">{d}</span>
              <span className={cn('grid size-9 place-items-center rounded-full text-[12px] font-medium', i === 2 ? 'bg-[#c6f432] text-black' : i < 2 ? 'bg-white/10 text-white' : 'text-white/50 ring-1 ring-white/10')}>{7 + i}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-col gap-2.5">
          {[
            ['Mobility flow', '15 min · Recovery', true, CYAN],
            ['5 km tempo run', '28 min · Cardio', true, PINK],
            ['Upper body strength', '25 min · Strength', false, LIME],
            ['Core & balance', '20 min · Strength', false, LIME],
            ['Rest day', 'Active recovery', false, 'rgba(255,255,255,0.4)'],
          ].map(([n, m, done, c]) => (
            <div key={n as string} className="flex items-center gap-3 rounded-2xl bg-white/[0.05] p-3.5">
              <span className="h-10 w-1 rounded-full" style={{ background: c as string }} />
              <div className="flex-1">
                <p className={cn('text-[14px] font-medium', done ? 'text-white/50 line-through' : 'text-white')}>{n}</p>
                <p className="text-[11.5px] text-white/58">{m}</p>
              </div>
              <span className={cn('grid size-6 place-items-center rounded-full', done ? 'bg-[#c6f432] text-black' : 'ring-1 ring-white/20')}>{done && <Icon name="check" size={13} strokeWidth={3} />}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // progress
  return (
    <div className="px-5 pb-24">
      <h4 className="mt-2 text-[24px] font-semibold tracking-tight text-white">Progress</h4>
      <div className="mt-4 rounded-3xl bg-white/[0.05] p-4">
        <div className="flex items-baseline justify-between">
          <p className="text-[12px] text-white/50">Active minutes</p>
          <p className="text-[11px] text-[#c6f432]">▲ 18% vs last week</p>
        </div>
        <p className="mt-1 text-[26px] font-semibold text-white">214 <span className="text-[12px] text-white/58">min</span></p>
        <div className="mt-3 h-[90px]"><BarChart data={[22, 35, 28, 46, 30, 38, 15]} color={LIME} height={90} highlight={3} /></div>
        <div className="mt-1 flex justify-between px-1 text-[10px] text-white/55">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i}>{d}</span>)}</div>
      </div>
      <p className="mb-2 mt-5 text-[13px] font-medium text-white">Achievements</p>
      <div className="grid grid-cols-3 gap-2.5">
        {[
          ['flame', '10-day streak', LIME],
          ['target', 'First 5K', PINK],
          ['bolt', '50 workouts', CYAN],
        ].map(([ic, l, c]) => (
          <div key={l} className="flex flex-col items-center rounded-2xl bg-white/[0.05] p-3 text-center">
            <span className="grid size-11 place-items-center rounded-full" style={{ background: `${c}22`, color: c }}><Icon name={ic as IconName} size={19} /></span>
            <p className="mt-2 text-[11px] leading-tight text-white/75">{l}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-3xl bg-white/[0.05] p-4">
        <p className="text-[12px] text-white/50">Personal best · 5 km</p>
        <p className="mt-1 text-[22px] font-semibold text-white">24:18</p>
        <div className="mt-1"><Sparkline data={[29.2, 28.4, 27.9, 27.1, 26.5, 25.8, 25.1, 24.3]} color={CYAN} /></div>
      </div>
    </div>
  )
}

function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <PhoneFrame className={cn('w-[320px]', className)}>
      <div className="relative h-[660px] bg-black">{children}</div>
    </PhoneFrame>
  )
}

export function FitTrackPreview({ view = 'today', onViewChange, interactive }: PreviewProps) {
  const [goal, setGoal] = useState('Move more every day')
  const t = interactive ? 0 : -1
  const ids = fittrackViews.map((v) => v.id)
  const i = Math.max(0, ids.indexOf(view))
  const left = ids[(i + ids.length - 1) % ids.length]
  const right = ids[(i + 1) % ids.length]

  const render = (id: string, live: boolean) => (
    <>
      <StatusBar />
      <Screen id={id} onChange={live ? onViewChange : undefined} t={live ? t : -1} goal={goal} setGoal={setGoal} />
      {id !== 'onboarding' && <TabBar active={id} onChange={live ? onViewChange : undefined} t={live ? t : -1} />}
    </>
  )

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden" style={{ background: 'radial-gradient(60% 70% at 50% 40%, rgba(198,244,50,0.12), transparent 70%), #0a0b0c' }}>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" aria-hidden="true" />
      <div className="relative z-0 -mr-10 translate-y-6 scale-[0.86] opacity-55 transition hover:opacity-80">
        <div inert>
          <Phone>{render(left, false)}</Phone>
        </div>
        <button type="button" tabIndex={t} onClick={() => onViewChange?.(left)} aria-label={`Show ${left} screen`} className="absolute inset-0 rounded-[46px]" />
      </div>
      <div className="relative z-10">
        <Phone className="shadow-[0_50px_120px_-20px_rgba(198,244,50,0.25)]">{render(view, true)}</Phone>
      </div>
      <div className="relative z-0 -ml-10 translate-y-6 scale-[0.86] opacity-55 transition hover:opacity-80">
        <div inert>
          <Phone>{render(right, false)}</Phone>
        </div>
        <button type="button" tabIndex={t} onClick={() => onViewChange?.(right)} aria-label={`Show ${right} screen`} className="absolute inset-0 rounded-[46px]" />
      </div>
    </div>
  )
}
