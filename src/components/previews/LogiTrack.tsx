import { useEffect, useState } from 'react'
import { AreaChart, Donut } from '@/components/charts/Charts'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { AppShell, Btn, Kpi, PageTitle, Panel, Seg, Status, fmt, type PreviewProps, type View } from './kit'

const HUE = '#0a7ea0'
const SLATE = '#55606b'
const AMBER = '#b45309'

export const logitrackViews: View[] = [
  { id: 'fleet', label: 'Live map', icon: 'truck' },
  { id: 'vehicles', label: 'Vehicles', icon: 'car' },
  { id: 'warehouse', label: 'Warehouse', icon: 'box' },
  { id: 'shipments', label: 'Shipments', icon: 'layers' },
]

/* ------------------------------------------------------------------ */
/* Vehicle artwork                                                     */
/* ------------------------------------------------------------------ */

type VType = 'van' | 'pickup' | 'truck'
const typeLabel: Record<VType, string> = { van: 'Panel van', pickup: 'Pickup', truck: 'Box truck' }

/** Side view of a fleet vehicle (decorative; the vehicle type is always written next to it). */
function VehicleSide({ type, electric, cargo = true, className }: { type: VType; electric?: boolean; cargo?: boolean; className?: string }) {
  const wheel = (cx: number, cy: number, r = 12.5) => (
    <g key={cx}>
      <circle cx={cx} cy={cy} r={r + 3} fill="#2b3237" />
      <circle cx={cx} cy={cy} r={r} fill="#1c2226" />
      <circle cx={cx} cy={cy} r={r * 0.5} fill="#c3cad0" />
      <circle cx={cx} cy={cy} r={r * 0.16} fill="#5d676f" />
    </g>
  )
  return (
    <svg viewBox="0 0 216 92" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="108" cy="86" rx="98" ry="4" fill="rgba(15,20,30,0.13)" />
      {type === 'van' && (
        <>
          <defs>
            <clipPath id="lt-van-body"><path d="M10 74V24q0-8 8-8h132q8 0 12 6l18 22q18 2 22 8 3 4 3 12v10Z" /></clipPath>
          </defs>
          <path d="M10 74V24q0-8 8-8h132q8 0 12 6l18 22q18 2 22 8 3 4 3 12v10Z" fill="#fbfcfd" stroke="#cfd6dc" strokeWidth="1.2" />
          <g clipPath="url(#lt-van-body)">
            <rect x="0" y="52" width="216" height="7" fill={HUE} />
            <rect x="0" y="59" width="216" height="2" fill="#7cc6dc" />
          </g>
          <path d="M152 24l20 22h-20Z" fill="#22303a" />
          <path d="M155 27l12 13" stroke="#5f7684" strokeWidth="1.4" />
          <path d="M144 20v52M96 20v52" stroke="#d5dbe0" strokeWidth="1.2" />
          <rect x="88" y="36" width="5" height="2.4" rx="1.2" fill="#9aa4ac" />
          <rect x="136" y="36" width="5" height="2.4" rx="1.2" fill="#9aa4ac" />
          <path d="M174 40l6-2v6h-4Z" fill="#2b3237" />
          <text x="22" y="44" fontSize="13" fontWeight="700" fill={HUE} fontFamily="Geist Variable, sans-serif" letterSpacing="-0.3">LogiTrack</text>
          {electric && <text x="104" y="57.6" fontSize="5.6" fontWeight="600" fill="#ffffff" fontFamily="Geist Variable, sans-serif">100% ELECTRIC</text>}
          <rect x="196" y="54" width="7" height="5" rx="1.5" fill="#ffd76a" />
          <rect x="10" y="34" width="3" height="12" rx="1" fill="#d64545" />
          <rect x="188" y="68" width="18" height="7" rx="2" fill="#39434b" />
          <rect x="6" y="68" width="10" height="7" rx="2" fill="#39434b" />
          {wheel(46, 74)}
          {wheel(168, 74)}
        </>
      )}
      {type === 'pickup' && (
        <>
          {cargo && (
            <>
              <rect x="20" y="32" width="26" height="16" rx="1.5" fill="#c9a06a" stroke="#a9824f" />
              <path d="M20 40h26" stroke="#a9824f" />
              <rect x="50" y="26" width="30" height="22" rx="1.5" fill="#d8b47e" stroke="#a9824f" />
              <path d="M65 26v22" stroke="#a9824f" />
              <rect x="84" y="38" width="16" height="10" rx="1.5" fill="#8a949c" />
            </>
          )}
          <path d="M10 74V46h96V30q0-8 8-8h32q6 0 10 6l14 16q22 2 27 8 3 4 3 12v10Z" fill={SLATE} stroke="#434c55" strokeWidth="1.2" />
          <rect x="10" y="44" width="96" height="4" fill="#434c55" />
          <path d="M18 54h80" stroke="#49525a" strokeWidth="1.2" />
          <path d="M114 28h24v16h-28V32q0-4 4-4Z" fill="#22303a" />
          <path d="M144 28q4 0 7 3l11 13h-18Z" fill="#22303a" />
          <path d="M141 26v46" stroke="#49525a" strokeWidth="1.2" />
          <rect x="130" y="50" width="6" height="2.4" rx="1.2" fill="#c3cad0" />
          <rect x="106" y="56" width="94" height="5" fill={HUE} />
          <rect x="196" y="54" width="7" height="5" rx="1.5" fill="#ffd76a" />
          <rect x="10" y="50" width="3" height="10" rx="1" fill="#d64545" />
          <rect x="188" y="68" width="18" height="7" rx="2" fill="#2b3237" />
          <rect x="6" y="68" width="10" height="7" rx="2" fill="#2b3237" />
          {wheel(42, 74)}
          {wheel(168, 74)}
        </>
      )}
      {type === 'truck' && (
        <>
          <rect x="6" y="8" width="138" height="60" rx="3" fill="#fbfcfd" stroke="#cfd6dc" strokeWidth="1.2" />
          <rect x="6" y="50" width="138" height="7" fill={HUE} />
          <text x="18" y="38" fontSize="15" fontWeight="700" fill={HUE} fontFamily="Geist Variable, sans-serif" letterSpacing="-0.3">LogiTrack</text>
          <text x="18" y="47" fontSize="6.5" fill="#5b6670" fontFamily="Geist Variable, sans-serif">Brescia · Milan · Genoa</text>
          <path d="M140 8v60" stroke="#d5dbe0" strokeWidth="1.2" />
          <path d="M148 72V30q0-8 8-8h18q8 0 12 8l10 20q8 2 9 10v12Z" fill={HUE} stroke="#086a87" strokeWidth="1.2" />
          <path d="M160 28h14q4 0 6 4l7 14h-27Z" fill="#22303a" />
          <rect x="164" y="52" width="6" height="2.4" rx="1.2" fill="#d7eef5" />
          <rect x="6" y="68" width="200" height="6" rx="1.5" fill="#2b3237" />
          <rect x="196" y="56" width="7" height="5" rx="1.5" fill="#ffd76a" />
          <rect x="6" y="56" width="3" height="10" rx="1" fill="#d64545" />
          {wheel(34, 76, 11.5)}
          {wheel(62, 76, 11.5)}
          {wheel(176, 76, 11.5)}
        </>
      )}
    </svg>
  )
}

/** Top-down vehicle for the map, pointing along +x, centred on 0,0. */
function VehicleTop({ type }: { type: VType }) {
  const glass = '#1d2a33'
  if (type === 'truck')
    return (
      <g filter="url(#lt-shadow)">
        <rect x="-15" y="-5" width="21" height="10" rx="1.2" fill="#fbfcfd" stroke="#33414c" strokeWidth="0.7" />
        <rect x="-13" y="-1" width="17" height="2" fill={HUE} />
        <rect x="7" y="-4.6" width="8" height="9.2" rx="2" fill={HUE} stroke="#065a73" strokeWidth="0.7" />
        <rect x="12" y="-3.6" width="2.2" height="7.2" rx="0.8" fill={glass} />
      </g>
    )
  if (type === 'pickup')
    return (
      <g filter="url(#lt-shadow)">
        <rect x="-10" y="-4.6" width="20" height="9.2" rx="2" fill={SLATE} stroke="#2f363c" strokeWidth="0.7" />
        <rect x="-9" y="-3.4" width="8.5" height="6.8" rx="0.6" fill="#38414a" />
        <rect x="-8" y="-2.4" width="3.6" height="2.6" fill="#d0a56c" />
        <rect x="0.4" y="-3.6" width="1.4" height="7.2" fill={glass} />
        <rect x="6" y="-3.6" width="2.4" height="7.2" rx="0.8" fill={glass} />
      </g>
    )
  return (
    <g filter="url(#lt-shadow)">
      <rect x="-10.5" y="-4.6" width="21" height="9.2" rx="2.2" fill="#fbfcfd" stroke="#33414c" strokeWidth="0.7" />
      <rect x="-8.5" y="-0.9" width="13" height="1.8" fill={HUE} />
      <rect x="5.4" y="-3.7" width="2.8" height="7.4" rx="0.9" fill={glass} />
      <rect x="5" y="-5.6" width="1.6" height="1.2" rx="0.4" fill="#33414c" />
      <rect x="5" y="4.4" width="1.6" height="1.2" rx="0.4" fill="#33414c" />
    </g>
  )
}

/** Italian-style number plate. */
function Plate({ children }: { children: string }) {
  return (
    <span className="inline-flex h-[18px] items-stretch overflow-hidden rounded-[3px] border border-fg/25 bg-white font-mono text-[10.5px] font-semibold tracking-[0.06em] text-fg">
      <span className="grid w-[10px] place-items-end bg-[#1f47b8] pb-px text-[6px] font-bold text-white">I</span>
      <span className="grid place-items-center px-1.5">{children}</span>
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Map geometry (stylised northern Italy, 640 × 560, not to scale)     */
/* ------------------------------------------------------------------ */

type Pt = [number, number]

const cities: Record<string, Pt> = {
  Turin: [80, 300],
  Milan: [230, 210],
  Bergamo: [300, 170],
  Brescia: [365, 190],
  Verona: [465, 205],
  Venice: [585, 195],
  Bologna: [470, 395],
  Genoa: [190, 430],
}
const towns: Record<string, Pt> = {
  Novara: [160, 240],
  Como: [222, 150],
  Piacenza: [305, 305],
  Parma: [375, 335],
  Modena: [440, 370],
  Padua: [545, 215],
  Alessandria: [175, 345],
}

const motorways: Record<string, { ref: string; pts: Pt[] }> = {
  'Turin-Milan': { ref: 'A4', pts: [[80, 300], [120, 276], [160, 240], [196, 222], [230, 210]] },
  'Milan-Bergamo': { ref: 'A4', pts: [[230, 210], [266, 192], [300, 170]] },
  'Bergamo-Brescia': { ref: 'A4', pts: [[300, 170], [334, 183], [365, 190]] },
  'Brescia-Verona': { ref: 'A4', pts: [[365, 190], [412, 202], [465, 205]] },
  'Verona-Venice': { ref: 'A4', pts: [[465, 205], [508, 214], [545, 215], [566, 205], [585, 195]] },
  'Milan-Bologna': { ref: 'A1', pts: [[230, 210], [262, 256], [305, 305], [340, 322], [375, 335], [410, 352], [440, 370], [470, 395]] },
  'Milan-Genoa': { ref: 'A7', pts: [[230, 210], [216, 260], [206, 312], [198, 372], [194, 404], [190, 430]] },
  'Turin-Alessandria': { ref: 'A21', pts: [[80, 300], [124, 328], [175, 345], [198, 372]] },
  'Verona-Modena': { ref: 'A22', pts: [[465, 205], [470, 262], [456, 320], [440, 370]] },
  'Brescia-Piacenza': { ref: 'A21', pts: [[365, 190], [342, 250], [305, 305]] },
}
const localRoads: Pt[][] = [
  [[230, 210], [226, 180], [222, 150]],
  [[160, 240], [170, 292], [175, 345]],
  [[365, 190], [350, 166], [334, 150]],
  [[465, 205], [446, 176], [430, 150]],
  [[305, 305], [240, 330], [175, 345]],
  [[375, 335], [420, 300], [470, 262]],
  [[545, 215], [520, 290], [470, 395]],
  [[80, 300], [70, 240], [96, 180]],
]

/** Catmull-Rom resampling so roads curve like real ones. */
function smooth(pts: Pt[], n = 8): Pt[] {
  const out: Pt[] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2
    for (let s = 0; s < n; s++) {
      const t = s / n, t2 = t * t, t3 = t2 * t
      out.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)) as Pt)
    }
  }
  out.push(pts[pts.length - 1])
  return out
}
const d = (pts: Pt[]) => 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')

/** Build a route from motorway sections; a leading "-" walks a section backwards. */
function chain(...keys: string[]): Pt[] {
  const out: Pt[] = []
  for (const k of keys) {
    const rev = k.startsWith('-')
    const pts = smooth(motorways[rev ? k.slice(1) : k].pts)
    const seq = rev ? [...pts].reverse() : pts
    out.push(...(out.length ? seq.slice(1) : seq))
  }
  return out
}

function locate(pts: Pt[], t: number): { p: Pt; angle: number; idx: number } {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]))
  let dist = Math.min(Math.max(t, 0), 1) * segs.reduce((a, b) => a + b, 0)
  for (let i = 0; i < segs.length; i++) {
    const a = pts[i], b = pts[i + 1]
    if (dist <= segs[i] || i === segs.length - 1) {
      const k = segs[i] ? Math.min(dist / segs[i], 1) : 0
      return { p: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], angle: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, idx: i }
    }
    dist -= segs[i]
  }
  return { p: pts[pts.length - 1], angle: 0, idx: pts.length - 2 }
}

/* ------------------------------------------------------------------ */
/* Fleet data                                                          */
/* ------------------------------------------------------------------ */

type Vehicle = {
  id: string
  type: VType
  model: string
  plate: string
  driver: string
  from: string
  via?: string
  to: string
  road: string
  path: Pt[]
  load: string
  payload: [number, number]
  energy: { label: string; value: number }
  eta: string
  delayed?: boolean
  speed: number
  odometer: number
  service: string
  electric?: boolean
}

const fleet: Vehicle[] = [
  { id: 'VAN-01', type: 'van', model: 'High-roof panel van · 3.5 t', plate: 'GF 482 TK', driver: 'Giulia Ferraro', from: 'Brescia', via: 'Milan', to: 'Turin', road: 'A4 motorway', path: chain('-Bergamo-Brescia', '-Milan-Bergamo', '-Turin-Milan'), load: '38 parcels · e-commerce', payload: [1050, 1400], energy: { label: 'Diesel', value: 62 }, eta: '15:40', speed: 0.016, odometer: 84210, service: 'in 2,800 km' },
  { id: 'PU-03', type: 'pickup', model: 'Double-cab pickup · 4×4', plate: 'FX 117 BR', driver: 'Marco Colombo', from: 'Brescia', via: 'Verona', to: 'Venice', road: 'A4 motorway', path: chain('Brescia-Verona', 'Verona-Venice'), load: 'Tiles & tools · 2 pallets', payload: [860, 1000], energy: { label: 'Diesel', value: 41 }, eta: '16:25 (+35 min)', delayed: true, speed: 0.011, odometer: 121940, service: 'in 600 km' },
  { id: 'VAN-04', type: 'van', model: 'Electric panel van · 3.5 t', plate: 'GL 905 EV', driver: 'Sara Ricci', from: 'Milan', to: 'Bologna', road: 'A1 motorway', path: chain('Milan-Bologna'), load: '26 parcels · pharmacy', payload: [720, 1400], energy: { label: 'Battery', value: 64 }, eta: '17:05', speed: 0.014, odometer: 23380, service: 'in 11,200 km', electric: true },
  { id: 'TRK-02', type: 'truck', model: 'Box truck · 12 t', plate: 'FZ 330 LM', driver: 'Andrea Greco', from: 'Bergamo', via: 'Milan', to: 'Genoa', road: 'A7 motorway', path: chain('-Milan-Bergamo', 'Milan-Genoa'), load: '14 pallets · machinery parts', payload: [4900, 6500], energy: { label: 'Diesel', value: 55 }, eta: '18:10', speed: 0.012, odometer: 203450, service: 'in 4,100 km' },
  { id: 'PU-05', type: 'pickup', model: 'Single-cab pickup', plate: 'GA 214 PD', driver: 'Luca Moretti', from: 'Verona', via: 'Modena', to: 'Bologna', road: 'A22 motorway', path: [], load: 'Garden supplies · farm order', payload: [640, 1000], energy: { label: 'Diesel', value: 73 }, eta: '17:30', speed: 0.015, odometer: 67120, service: 'in 7,500 km' },
  { id: 'VAN-07', type: 'van', model: 'High-roof panel van · 3.5 t', plate: 'GH 671 TK', driver: 'Elena Bruno', from: 'Brescia', to: 'Verona', road: 'A4 motorway', path: chain('Brescia-Verona'), load: '31 parcels · Verona shops', payload: [910, 1400], energy: { label: 'Diesel', value: 88 }, eta: '14:55', speed: 0.03, odometer: 45670, service: 'in 9,300 km' },
]
// PU-05 continues from Modena to Bologna only (last section of the A1).
fleet[4].path = [...smooth(motorways['Verona-Modena'].pts), ...smooth(motorways['Milan-Bologna'].pts.slice(-2)).slice(1)]

/** Where the A4 queue is (fraction of PU-03's route). */
const QUEUE: [number, number] = [0.36, 0.58]

const typeFilter: Record<string, VType | undefined> = { All: undefined, Vans: 'van', Pickups: 'pickup', Trucks: 'truck' }

/* ------------------------------------------------------------------ */

export function LogiTrackPreview({ view = 'fleet', onViewChange, interactive }: PreviewProps) {
  const [progress, setProgress] = useState([0.47, 0.44, 0.34, 0.6, 0.42, 0])
  const [dispatched, setDispatched] = useState(false)
  const [selected, setSelected] = useState(0)
  const [filter, setFilter] = useState('All')

  const moving = (i: number) => i !== 5 || dispatched

  // Simulated GPS feed (interactive demo only).
  useEffect(() => {
    if (!interactive || view !== 'fleet') return
    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      const dt = Math.min(64, now - last) / 1000
      last = now
      setProgress((ps) =>
        ps.map((p, i) => {
          if (!moving(i)) return p
          const v = fleet[i]
          const inQueue = v.delayed && p > QUEUE[0] && p < QUEUE[1]
          const next = p + v.speed * dt * (inQueue ? 0.3 : 1)
          if (i === 5) return Math.min(next, 1)
          return next >= 1 ? 0.02 : next
        }),
      )
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [interactive, view, dispatched]) // eslint-disable-line react-hooks/exhaustive-deps

  const v = fleet[selected]
  const t = interactive ? 0 : -1
  const statusOf = (i: number): { label: string; tone: 'green' | 'amber' | 'blue' | 'gray' } => {
    if (i === 5 && !dispatched) return { label: 'Loading', tone: 'blue' }
    if (i === 5 && progress[5] >= 1) return { label: 'Arrived', tone: 'gray' }
    return fleet[i].delayed ? { label: 'Delayed', tone: 'amber' } : { label: 'On time', tone: 'green' }
  }
  const onRoad = fleet.filter((_, i) => moving(i)).length

  return (
    <AppShell brand="LogiTrack" hue={HUE} views={logitrackViews} active={view} onNav={onViewChange} interactive={interactive} user="DP" search="Track plate, shipment, driver…" extraNav={[{ label: 'Orders', icon: 'cart' }, { label: 'Analytics', icon: 'chart' }]}>
      {view === 'fleet' && (
        <div className="grid h-full grid-cols-[1fr_300px] gap-4">
          <div className="flex min-h-0 flex-col gap-3">
            <div className="grid grid-cols-4 gap-3">
              <Kpi label="On the road" value={`${onRoad} of 6`} />
              <Kpi label="On-time rate (today)" value="96.1%" delta={1.4} />
              <Kpi label="Stops today" value="64" delta={6} />
              <Kpi label="Exceptions" value="1" />
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-fg/[0.09] bg-[#f2efe9]">
              <svg viewBox="0 0 640 560" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Live road map of northern Italy with vans, pickups and a box truck (simulated)">
                <defs>
                  <filter id="lt-shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="0.6" dy="1" stdDeviation="0.9" floodColor="#0f141e" floodOpacity="0.35" />
                  </filter>
                  <linearGradient id="lt-alps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#d5dfcc" />
                    <stop offset="1" stopColor="#e6eadc" />
                  </linearGradient>
                </defs>
                {/* relief & land cover */}
                <path d="M0 0h640v120c-30 12-60-6-96 8s-62-2-96 10-70-18-104-4-60 6-92-6-70 14-102 6S80 150 40 158 0 180 0 180Z" fill="url(#lt-alps)" />
                <path d="M0 0h640v62c-40 8-80-10-120 2s-90-4-130 6-80-8-120 0-90 10-130 0S30 80 0 86Z" fill="#cbd8c0" />
                <path d="M100 470c30-30 70-50 120-56s120 8 170 0 70-20 90-34v70c-60 30-140 40-220 36s-120 14-160-16Z" fill="#dfe6d3" />
                {[[120, 120, 30, 14], [270, 110, 26, 10], [520, 120, 34, 12], [330, 450, 40, 12], [60, 230, 18, 30], [600, 330, 16, 26]].map(([x, y, rx, ry], i) => (
                  <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#cfe1bf" />
                ))}
                {/* water */}
                <path d="M0 468c40-8 90-24 130-28s60 0 72 6c22 10 50 26 90 40s40 34 40 74H0Z" fill="#a9d3e1" />
                <path d="M640 150c-30 10-44 26-50 46s8 34-4 60-30 52-20 86 34 54 50 82 24 50 24 86Z" fill="#a9d3e1" />
                <path d="M152 92c6 20 4 44 8 62s-2 20-6 6-8-40-8-58 2-24 6-10Z" fill="#a9d3e1" />
                <path d="M232 70c2 22 6 40 10 60s-2 24-6 8-4-24-8-14-8 26-10 16 4-30 8-44 4-36 6-26Z" fill="#a9d3e1" />
                <path d="M336 128c4 10 4 22 2 32s-6 6-6-4 0-34 4-28Z" fill="#a9d3e1" />
                <path d="M418 86c4 16 6 30 14 50s10 38-2 46-26-6-24-26 6-26 6-42-2-42 6-28Z" fill="#a9d3e1" />
                <path d="M86 308c40 4 70-12 110-6s70 10 106 4 66 18 104 22 64-6 96-16 52-20 86-30" fill="none" stroke="#a9d3e1" strokeWidth="3" strokeLinecap="round" />
                {/* urban areas */}
                {Object.entries(cities).map(([n, [x, y]]) => (
                  <ellipse key={n} cx={x} cy={y} rx={n === 'Milan' ? 26 : 16} ry={n === 'Milan' ? 20 : 12} fill="#e4ded4" />
                ))}
                {/* local roads */}
                {localRoads.map((r, i) => (
                  <g key={i}>
                    <path d={d(smooth(r))} fill="none" stroke="#d3cdc2" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d={d(smooth(r))} fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                ))}
                {/* motorways: casing, fill */}
                {Object.entries(motorways).map(([k, m]) => (
                  <path key={k} d={d(smooth(m.pts))} fill="none" stroke="#d48a2e" strokeWidth="6.2" strokeLinecap="round" strokeLinejoin="round" />
                ))}
                {Object.entries(motorways).map(([k, m]) => (
                  <path key={k} d={d(smooth(m.pts))} fill="none" stroke="#fbcf86" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                ))}
                {/* live traffic: queue on the A4 east of Verona */}
                <path d={d(fleet[1].path.filter((_, i, a) => i / (a.length - 1) >= QUEUE[0] && i / (a.length - 1) <= QUEUE[1]))} fill="none" stroke="#d93a3a" strokeWidth="4" strokeLinecap="round" />
                {/* selected route: travelled part grey, the rest in the brand colour */}
                {moving(selected) && (() => {
                  const { p, idx } = locate(v.path, progress[selected])
                  const done = [...v.path.slice(0, idx + 1), p]
                  const rest = [p, ...v.path.slice(idx + 1)]
                  return (
                    <g>
                      <path d={d(v.path)} fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                      <path d={d(done)} fill="none" stroke="#8d99a3" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                      <path d={d(rest)} fill="none" stroke={v.delayed ? AMBER : HUE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  )
                })()}
                {/* motorway shields */}
                {([['A4', 170, 236], ['A4', 520, 222], ['A1', 252, 248], ['A7', 200, 300], ['A22', 476, 300], ['A21', 124, 338], ['A21', 338, 236]] as const).map(([ref, x, y], i) => (
                  <g key={i} transform={`translate(${x} ${y})`}>
                    <rect x={-ref.length * 3.4 - 3} y="-6" width={ref.length * 6.8 + 6} height="12" rx="2.5" fill="#1b7a43" stroke="#ffffff" strokeWidth="1" />
                    <text textAnchor="middle" y="3.4" fontSize="8.5" fontWeight="700" fill="#ffffff" fontFamily="Geist Variable, sans-serif">{ref}</text>
                  </g>
                ))}
                {/* place names */}
                <text x="300" y="40" fontSize="10" letterSpacing="6" fill="#7a876f" fontFamily="Geist Variable, sans-serif">ALPS</text>
                <text x="420" y="132" fontSize="8" fontStyle="italic" fill="#3d7f99" fontFamily="Geist Variable, sans-serif" transform="rotate(-70 420 132)">Lake Garda</text>
                <text x="48" y="512" fontSize="9.5" fontStyle="italic" letterSpacing="1" fill="#3d7f99" fontFamily="Geist Variable, sans-serif">Ligurian Sea</text>
                <text x="580" y="440" fontSize="9.5" fontStyle="italic" letterSpacing="1" fill="#3d7f99" fontFamily="Geist Variable, sans-serif" transform="rotate(64 580 440)">Adriatic Sea</text>
                <text x="372" y="322" fontSize="8" fontStyle="italic" fill="#3d7f99" fontFamily="Geist Variable, sans-serif">Po</text>
                {Object.entries(towns).map(([n, [x, y]]) => (
                  <g key={n}>
                    <circle cx={x} cy={y} r="2" fill="#ffffff" stroke="#6b7680" strokeWidth="1" />
                    <text x={x + 5} y={y + 10} fontSize="8.5" fill="#5b6670" fontFamily="Geist Variable, sans-serif">{n}</text>
                  </g>
                ))}
                {Object.entries(cities).map(([n, [x, y]]) => (
                  <g key={n}>
                    <circle cx={x} cy={y} r="3.4" fill="#ffffff" stroke="#2d3640" strokeWidth="1.5" />
                    <text x={x + 7} y={y - 7} fontSize="11" fontWeight="600" fill="#2d3640" stroke="#f2efe9" strokeWidth="3" paintOrder="stroke" fontFamily="Geist Variable, sans-serif">{n}</text>
                  </g>
                ))}
                {/* depot */}
                <g transform="translate(372 162)">
                  <rect x="-15" y="-9" width="30" height="16" rx="3" fill="#2d3640" />
                  <path d="M-9 4v-6l5-3 5 3v6M-1 4v-4h-2v4M3 4v-7h6v7" fill="none" stroke="#ffffff" strokeWidth="1" />
                  <path d="M-3 7l3 4 3-4Z" fill="#2d3640" />
                </g>
                {/* vehicles */}
                {fleet.map((veh, i) => {
                  if (!moving(i)) return null
                  const { p: [x, y], angle } = locate(veh.path, progress[i])
                  const active = i === selected
                  return (
                    <g key={veh.id} onClick={() => interactive && setSelected(i)} style={{ cursor: interactive ? 'pointer' : 'default' }}>
                      <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
                        {active && <circle r="17" fill={veh.delayed ? AMBER : HUE} fillOpacity="0.16" stroke={veh.delayed ? AMBER : HUE} strokeOpacity="0.5" />}
                        <g transform={`rotate(${angle.toFixed(1)})`}><VehicleTop type={veh.type} /></g>
                      </g>
                      <g transform={`translate(${x.toFixed(1)} ${(y - (active ? 26 : 18)).toFixed(1)})`}>
                        <rect x={veh.delayed ? -22 : -18} y="-7" width={veh.delayed ? 44 : 36} height="13" rx="6.5" fill={active ? '#1d2a33' : '#ffffff'} stroke="#1d2a33" strokeOpacity="0.25" />
                        {veh.delayed && <circle cx="-14" cy="-0.5" r="2.6" fill="#f0a020" />}
                        <text x={veh.delayed ? 3 : 0} y="2.6" textAnchor="middle" fontSize="8" fontWeight="600" fill={active ? '#ffffff' : '#1d2a33'} fontFamily="Geist Mono Variable, monospace">{veh.id}</text>
                      </g>
                    </g>
                  )
                })}
              </svg>
              <div className="absolute right-3 top-3 flex flex-col overflow-hidden rounded-lg border border-fg/10 bg-white text-fg/70 shadow-sm" aria-hidden="true">
                <span className="grid size-7 place-items-center border-b border-fg/10"><Icon name="plus" size={13} /></span>
                <span className="grid size-7 place-items-center"><Icon name="minus" size={13} /></span>
              </div>
              <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg border border-fg/10 bg-white px-2.5 py-1.5 text-[11px] text-fg/80 shadow-sm">
                <span className="h-1 w-5 rounded-full bg-[#d93a3a]" /> Queue 6 km · A4 Verona → Padua
              </div>
              <div className="absolute bottom-3 left-3 flex items-center gap-3 rounded-lg border border-fg/10 bg-white px-2.5 py-1.5 text-[11px] text-fg/80 shadow-sm">
                <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-[#0d8050]" /> Simulated GPS</span>
                <span className="h-3 w-px bg-fg/15" />
                {(['van', 'pickup', 'truck'] as VType[]).map((ty) => (
                  <span key={ty} className="flex items-center gap-1">
                    <svg viewBox="-16 -7 32 14" className="h-[12px] w-[26px]" aria-hidden="true"><VehicleTop type={ty} /></svg>
                    {ty === 'van' ? 'Van' : ty === 'pickup' ? 'Pickup' : 'Truck'}
                  </span>
                ))}
              </div>
              <div className="absolute bottom-3 right-3 rounded-md bg-white px-2 py-1 text-[10.5px] text-fg/80 shadow-sm">
                <div className="mb-0.5 h-1 w-14 border-x border-b border-fg/60" /> 20 km
              </div>
            </div>
          </div>

          <div className="flex min-h-0 flex-col gap-3">
            <Panel title="Vehicles · Brescia depot" className="!p-3">
              <ul className="flex flex-col gap-0.5">
                {fleet.map((veh, i) => {
                  const st = statusOf(i)
                  return (
                    <li key={veh.id}>
                      <button
                        type="button"
                        tabIndex={t}
                        onClick={() => setSelected(i)}
                        aria-pressed={i === selected}
                        className={cn('flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition', i === selected ? 'bg-fg/[0.07]' : 'hover:bg-fg/[0.03]')}
                      >
                        <VehicleSide type={veh.type} electric={veh.electric} className="h-[20px] w-[48px] shrink-0" />
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-[11px] text-fg/86">{veh.id}</span>
                          <span className="block truncate text-[11px] text-fg/66">{veh.from} → {veh.to}</span>
                        </span>
                        <Status tone={st.tone}>{st.label}</Status>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </Panel>
            <Panel className="flex min-h-0 flex-1 flex-col !p-3">
              <div className="rounded-lg bg-gradient-to-b from-[#eef4f7] to-[#f7f9fa] px-6 pt-2">
                <VehicleSide type={v.type} electric={v.electric} className="mx-auto block h-[50px] w-full" />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-fg">{v.id} · {typeLabel[v.type]}</p>
                  <p className="truncate text-[11px] text-fg/66">{v.driver} · {v.load}</p>
                </div>
                <span className="shrink-0"><Plate>{v.plate}</Plate></span>
              </div>
              {selected === 5 && !dispatched ? (
                <div className="mt-3 flex flex-1 flex-col">
                  <p className="text-[12px] text-fg/70">At Brescia depot, dock 3. Loading is complete: 31 parcels, 910 kg, scanned.</p>
                  <div className="mt-3"><Btn hue={HUE} interactive={interactive} onClick={() => setDispatched(true)}><Icon name="send" size={13} /> Dispatch to Verona</Btn></div>
                </div>
              ) : (
                <>
                  <div className="mt-2.5 h-1.5 rounded-full bg-fg/[0.07]"><div className="h-full rounded-full" style={{ width: `${Math.min(progress[selected], 1) * 100}%`, background: v.delayed ? AMBER : HUE }} /></div>
                  <p className="mt-1.5 flex justify-between text-[11px] text-fg/66"><span>{Math.round(Math.min(progress[selected], 1) * 100)}% of route · {v.road}</span><span>ETA {v.eta}</span></p>
                  <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-[11px]">
                    {[
                      ['Speed', v.delayed && progress[selected] > QUEUE[0] && progress[selected] < QUEUE[1] ? '18 km/h' : v.type === 'truck' ? '82 km/h' : '96 km/h'],
                      ['Payload', `${Math.round((v.payload[0] / v.payload[1]) * 100)}%`],
                      [v.energy.label, `${v.energy.value}%`],
                    ].map(([l, val]) => (
                      <div key={l} className="rounded-md bg-fg/[0.035] px-2 py-1"><p className="text-fg/66">{l}</p><p className="mt-0.5 font-medium tabular-nums text-fg">{val}</p></div>
                    ))}
                  </div>
                  <ol className="mt-2.5 flex flex-col gap-1.5 text-[11.5px]">
                    {[
                      ['Loaded & departed', `${v.from} · 08:05`, true],
                      [v.via ? `Passing ${v.via}` : 'On the motorway', v.road, progress[selected] > 0.4],
                      ['Arriving', v.to, progress[selected] > 0.9],
                    ].map(([l, s, ok]) => (
                      <li key={l as string} className="flex gap-2.5">
                        <span className={cn('mt-0.5 grid size-4 shrink-0 place-items-center rounded-full', ok ? 'text-white' : 'border border-fg/25')} style={ok ? { background: HUE } : undefined}>
                          {ok && <Icon name="check" size={10} strokeWidth={3} />}
                        </span>
                        <p className={ok ? 'text-fg/90' : 'text-fg/66'}>{l} <span className="text-fg/66">· {s}</span></p>
                      </li>
                    ))}
                  </ol>
                  {v.delayed && <p className="mt-auto rounded-md bg-[#b45309]/10 px-2 py-1.5 text-[11px] text-[#8a5208]">Queue on the A4. Customer notified by SMS with the new ETA.</p>}
                </>
              )}
            </Panel>
          </div>
        </div>
      )}

      {view === 'vehicles' && (
        <div className="flex h-full flex-col">
          <PageTitle
            title="Fleet"
            sub="Brescia depot · 6 vehicles · vans, pickups and a box truck · demo data"
            actions={<Seg options={Object.keys(typeFilter)} value={filter} onChange={setFilter} interactive={interactive} />}
          />
          <div className="grid grid-cols-3 gap-3">
            {fleet.map((veh, i) => ({ veh, i })).filter(({ veh }) => !typeFilter[filter] || veh.type === typeFilter[filter]).map(({ veh, i }) => {
              const st = statusOf(i)
              const pct = Math.round((veh.payload[0] / veh.payload[1]) * 100)
              const serviceSoon = veh.service === 'in 600 km'
              return (
                <article key={veh.id} className="rounded-xl border border-fg/[0.09] bg-white p-3">
                  <div className="relative rounded-lg bg-gradient-to-b from-[#eef4f7] to-[#f6f8f9] px-5 pb-0.5 pt-2">
                    <VehicleSide type={veh.type} electric={veh.electric} cargo={veh.type !== 'pickup' || i === 1 || i === 4} className="mx-auto block h-[62px] w-full" />
                    <span className="absolute left-2 top-2"><Status tone={st.tone}>{st.label}</Status></span>
                  </div>
                  <div className="mt-2 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="text-[13px] font-semibold text-fg">{veh.id} · {typeLabel[veh.type]}</h4>
                      <p className="truncate text-[11px] text-fg/66">{veh.model}</p>
                    </div>
                    <span className="shrink-0"><Plate>{veh.plate}</Plate></span>
                  </div>
                  <div className="mt-2">
                    <p className="flex justify-between text-[11px] text-fg/66"><span>Payload</span><span className="tabular-nums text-fg/86">{fmt(veh.payload[0])} / {fmt(veh.payload[1])} kg</span></p>
                    <div className="mt-1 h-1.5 rounded-full bg-fg/[0.07]"><div className="h-full rounded-full" style={{ width: `${pct}%`, background: pct > 85 ? AMBER : HUE }} /></div>
                  </div>
                  <dl className="mt-2 grid grid-cols-3 gap-1.5 text-[11px]">
                    {[
                      [veh.energy.label, `${veh.energy.value}%`],
                      ['Odometer', `${fmt(veh.odometer)} km`],
                      ['Service', veh.service.replace('in ', '')],
                    ].map(([l, val]) => (
                      <div key={l} className={cn('rounded-md px-2 py-1', l === 'Service' && serviceSoon ? 'bg-[#b45309]/10' : 'bg-fg/[0.035]')}>
                        <dt className={l === 'Service' && serviceSoon ? 'text-[#8a5208]' : 'text-fg/66'}>{l}</dt>
                        <dd className={cn('mt-0.5 font-medium tabular-nums', l === 'Service' && serviceSoon ? 'text-[#8a5208]' : 'text-fg')}>{val}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-2 flex items-center justify-between gap-2 border-t border-fg/[0.08] pt-2">
                    <p className="min-w-0 truncate text-[11px] text-fg/66">{veh.driver} · {veh.from} → {veh.to}</p>
                    <button
                      type="button"
                      tabIndex={t}
                      onClick={() => {
                        setSelected(i)
                        onViewChange?.('fleet')
                      }}
                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-fg/10 px-2 py-1 text-[11px] font-medium text-fg/80 hover:bg-fg/[0.05]"
                    >
                      <Icon name="truck" size={12} /> {moving(i) ? 'Track' : 'Open'}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      )}

      {view === 'warehouse' && (
        <div className="flex h-full flex-col gap-4">
          <PageTitle title="Brescia distribution centre" sub="12,400 m² · 3 shifts · 4,820 bin locations" />
          <div className="grid grid-cols-4 gap-3">
            <Kpi label="Capacity used" value="78%" />
            <Kpi label="Orders to pick" value="214" />
            <Kpi label="Pick accuracy" value="99.6%" delta={0.2} />
            <Kpi label="Dock-to-stock" value="3.2h" delta={-8} />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-3 gap-3">
            <Panel title="Throughput (units / hour)" className="col-span-2">
              <AreaChart data={[820, 960, 1140, 1280, 1210, 1340, 1420, 1380, 1290, 1460, 1510, 1440]} color={HUE} height={170} width={640} labels={['06', '08', '10', '12', '14', '16', '18']} />
            </Panel>
            <Panel title="Zone utilisation">
              <div className="flex justify-center">
                <Donut size={110} segments={[{ value: 42, color: HUE }, { value: 26, color: '#3352e6' }, { value: 18, color: '#6a3fe0' }, { value: 14, color: 'rgba(15,20,30,0.12)' }]}>
                  <div><p className="text-[17px] font-semibold">78%</p><p className="text-[10px] text-fg/64">used</p></div>
                </Donut>
              </div>
              <ul className="mt-3 space-y-1.5 text-[12px]">
                {[['Ambient', '42%', HUE], ['Chilled', '26%', '#3352e6'], ['Bulk', '18%', '#6a3fe0'], ['Free', '14%', 'rgba(15,20,30,0.3)']].map(([l, val, c]) => (
                  <li key={l} className="flex items-center gap-2"><span className="size-2 rounded-full" style={{ background: c }} /><span className="text-fg/66">{l}</span><span className="ml-auto tabular-nums">{val}</span></li>
                ))}
              </ul>
            </Panel>
          </div>
          <Panel title="Loading docks">
            <div className="grid grid-cols-6 gap-2">
              {([
                ['D1 · Inbound', 'Supplier truck', 'Unloading', 'truck'],
                ['D2 · Inbound', 'Free', '', null],
                ['D3 · Outbound', dispatched ? 'Free' : 'VAN-07', dispatched ? 'Departed' : 'Loading · 31 parcels', dispatched ? null : 'van'],
                ['D4 · Outbound', 'VAN-01', 'Due back 16:30', null],
                ['D5 · Outbound', 'Free', '', null],
                ['D6 · Returns', 'PU-03', 'Due back 19:10', null],
              ] as [string, string, string, VType | null][]).map(([dock, who, what, ty]) => (
                <div key={dock} className="rounded-lg bg-fg/[0.035] p-2.5">
                  <p className="text-[11px] text-fg/66">{dock}</p>
                  <div className="my-1.5 grid h-[30px] place-items-center rounded-md border border-dashed border-fg/15">
                    {ty ? <VehicleSide type={ty} className="h-[26px] w-[64px]" /> : <span className="text-[10.5px] text-fg/66">{who === 'Free' ? 'Bay empty' : 'On the road'}</span>}
                  </div>
                  <p className="text-[12px] font-medium text-fg/90">{who}</p>
                  <p className="text-[11px] text-fg/66">{what || 'Ready'}</p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      )}

      {view === 'shipments' && (
        <div className="flex h-full flex-col">
          <PageTitle title="Shipments" sub="Exceptions pinned first" />
          <div className="overflow-hidden rounded-xl border border-fg/[0.09]">
            <table className="w-full whitespace-nowrap text-left text-[12.5px]">
              <thead className="bg-fg/[0.025] text-[11px] uppercase tracking-wide text-fg/64">
                <tr>{['Shipment', 'Route', 'Vehicle', 'Load', 'ETA', 'Status'].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h}</th>)}</tr>
              </thead>
              <tbody>
                {[
                  ['SHP-7728', 'Brescia → Venice', 'pickup', 'PU-03 · Pickup', '2 pallets · tiles', '16:25 (+35m)', 'Delayed'],
                  ['SHP-7712', 'Brescia → Rome', null, 'Partner carrier', '6 pallets', 'Tomorrow', 'Delayed'],
                  ['SHP-7749', 'Brescia → Verona', 'van', 'VAN-07 · Van', '31 parcels', dispatched ? '14:55' : 'Not dispatched', dispatched ? 'On time' : 'Loading'],
                  ['SHP-7731', 'Brescia → Turin', 'van', 'VAN-01 · Van', '38 parcels', '15:40', 'On time'],
                  ['SHP-7735', 'Milan → Bologna', 'van', 'VAN-04 · E-van', '26 parcels', '17:05', 'On time'],
                  ['SHP-7744', 'Verona → Bologna', 'pickup', 'PU-05 · Pickup', 'Garden supplies', '17:30', 'On time'],
                  ['SHP-7740', 'Bergamo → Genoa', 'truck', 'TRK-02 · Box truck', '14 pallets', '18:10', 'On time'],
                  ['SHP-7705', 'Brescia → Trento', 'van', 'VAN-01 · Van', '22 parcels', '09:20', 'Delivered'],
                ].map(([id, route, ty, veh, load, eta, st]) => (
                  <tr key={id} className="border-t border-fg/[0.08]">
                    <td className="px-4 py-3 font-mono text-[11.5px] text-fg/74">{id}</td>
                    <td className="px-4 py-3 text-fg/90">{route}</td>
                    <td className="px-4 py-2">
                      <span className="flex items-center gap-2 text-fg/70">
                        {ty ? <VehicleSide type={ty as VType} className="h-[16px] w-[40px]" /> : <span className="grid h-[16px] w-[40px] place-items-center"><Icon name="truck" size={13} /></span>}
                        {veh}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-fg/66">{load}</td>
                    <td className="px-4 py-3 tabular-nums">{eta}</td>
                    <td className="px-4 py-3"><Status tone={({ 'On time': 'green', Delayed: 'amber', Loading: 'blue', Delivered: 'gray' } as const)[st as 'On time']}>{st}</Status></td>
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
