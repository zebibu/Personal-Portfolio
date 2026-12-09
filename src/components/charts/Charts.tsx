import { useId } from 'react'

/** Lightweight SVG charts for product previews. No runtime chart library needed. */

function scale(values: number[], w: number, h: number, pad = 4) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  const span = max - min || 1
  return values.map((v, i) => [
    (i / (values.length - 1)) * w,
    pad + (1 - (v - min) / span) * (h - pad * 2),
  ]) as [number, number][]
}

function smoothPath(pts: [number, number][]) {
  return pts.reduce((d, [x, y], i, a) => {
    if (i === 0) return `M${x},${y}`
    const [px, py] = a[i - 1]
    const cx = (px + x) / 2
    return `${d} C${cx},${py} ${cx},${y} ${x},${y}`
  }, '')
}

export function AreaChart({
  data,
  compare,
  color,
  width = 600,
  height = 180,
  labels,
  grid = true,
}: {
  data: number[]
  compare?: number[]
  color: string
  width?: number
  height?: number
  labels?: string[]
  grid?: boolean
}) {
  const id = useId()
  const all = compare ? [...data, ...compare] : data
  const max = Math.max(...all)
  const min = Math.min(...all) * 0.85
  const norm = (vals: number[]) =>
    vals.map((v, i) => [(i / (vals.length - 1)) * width, 6 + (1 - (v - min) / (max - min)) * (height - 12)] as [number, number])
  const pts = norm(data)
  const line = smoothPath(pts)
  return (
    <svg viewBox={`0 0 ${width} ${height + (labels ? 22 : 0)}`} className="h-auto w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={`g${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.32" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {grid &&
        [0.25, 0.5, 0.75].map((t) => (
          <line key={t} x1="0" x2={width} y1={height * t} y2={height * t} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 5" />
        ))}
      {compare && <path d={smoothPath(norm(compare))} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" strokeDasharray="4 4" />}
      <path d={`${line} L${width},${height} L0,${height} Z`} fill={`url(#g${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="4" fill={color} stroke="#0b0d10" strokeWidth="2" />
      {labels &&
        labels.map((l, i) => (
          <text
            key={l + i}
            x={(i / (labels.length - 1)) * width}
            y={height + 18}
            fill="rgba(255,255,255,0.35)"
            fontSize="10.5"
            fontFamily="Geist Mono Variable, monospace"
            textAnchor={i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle'}
          >
            {l}
          </text>
        ))}
    </svg>
  )
}

export function Sparkline({ data, color, width = 100, height = 30 }: { data: number[]; color: string; width?: number; height?: number }) {
  const pts = scale(data, width, height, 3)
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full overflow-visible" aria-hidden="true">
      <path d={smoothPath(pts)} fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function BarChart({
  data,
  color,
  height = 140,
  labels,
  highlight,
}: {
  data: number[]
  color: string
  height?: number
  labels?: string[]
  highlight?: number
}) {
  const max = Math.max(...data)
  const w = 100 / data.length
  return (
    <svg viewBox={`0 0 100 ${height + (labels ? 16 : 0)}`} preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
      {data.map((v, i) => {
        const h = (v / max) * (height - 4)
        const active = highlight === undefined || highlight === i
        return (
          <rect
            key={i}
            x={i * w + w * 0.18}
            y={height - h}
            width={w * 0.64}
            height={h}
            rx="1.2"
            fill={color}
            opacity={active ? 0.95 : 0.28}
          />
        )
      })}
    </svg>
  )
}

export function Donut({
  segments,
  size = 120,
  thickness = 14,
  children,
}: {
  segments: { value: number; color: string }[]
  size?: number
  thickness?: number
  children?: React.ReactNode
}) {
  const r = (size - thickness) / 2
  const c = 2 * Math.PI * r
  const total = segments.reduce((s, x) => s + x.value, 0)
  let offset = 0
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={thickness} />
        {segments.map((s, i) => {
          const len = (s.value / total) * c
          const el = (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth={thickness}
              strokeDasharray={`${Math.max(len - 3, 0)} ${c}`}
              strokeDashoffset={-offset}
              strokeLinecap="butt"
            />
          )
          offset += len
          return el
        })}
      </svg>
      {children && <div className="absolute inset-0 grid place-items-center text-center">{children}</div>}
    </div>
  )
}

export function Ring({ value, color, size = 80, thickness = 9, track = 'rgba(255,255,255,0.08)' }: { value: number; color: string; size?: number; thickness?: number; track?: string }) {
  const r = (size - thickness) / 2
  const c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={thickness} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={thickness}
        strokeLinecap="round"
        strokeDasharray={`${c * Math.min(value, 1)} ${c}`}
        style={{ transition: 'stroke-dasharray 1s cubic-bezier(.16,1,.3,1)' }}
      />
    </svg>
  )
}
