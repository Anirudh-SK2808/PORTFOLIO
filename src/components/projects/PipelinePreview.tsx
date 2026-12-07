import { useId } from 'react'
import type { PipelineStage } from '../../data/projects'

const W = 480
const H = 300
const BOX_W = 136
const BOX_H = 58
const ROW_GAP = 56
const PAD = 12

/**
 * Generic animated flow diagram: up to 6 stages laid out as a snake
 * (left→right, then right→left), with packets travelling along each link.
 */
export function PipelinePreview({ stages }: { stages: PipelineStage[] }) {
  const uid = useId().replace(/:/g, '')
  const n = Math.min(stages.length, 6)
  const cols = Math.min(3, n)
  const rows = Math.ceil(n / cols)
  const gapX = cols > 1 ? (W - 2 * PAD - cols * BOX_W) / (cols - 1) : 0
  const totalH = rows * BOX_H + (rows - 1) * ROW_GAP
  const y0 = (H - totalH) / 2

  const pos = stages.slice(0, n).map((_, i) => {
    const row = Math.floor(i / cols)
    const c = i % cols
    const col = row % 2 === 0 ? c : cols - 1 - c
    return { x: PAD + col * (BOX_W + gapX), y: y0 + row * (BOX_H + ROW_GAP), row }
  })

  const links = pos.slice(0, -1).map((a, i) => {
    const b = pos[i + 1]
    if (a.row === b.row) {
      const ltr = b.x > a.x
      const x1 = ltr ? a.x + BOX_W : a.x
      const x2 = ltr ? b.x : b.x + BOX_W
      const y = a.y + BOX_H / 2
      return `M${x1} ${y} H${x2}`
    }
    const x = a.x + BOX_W / 2
    return `M${x} ${a.y + BOX_H} V${b.y}`
  })

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full font-sans" aria-hidden="true">
      <defs>
        <pattern id={`dots-${uid}`} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.7" fill="rgb(255 255 255 / 0.06)" />
        </pattern>
        <radialGradient id={`pk-${uid}`}>
          <stop offset="0" stopColor="#c7d2ff" />
          <stop offset="1" stopColor="#7c9cff" stopOpacity="0" />
        </radialGradient>
        <marker
          id={`arrow-${uid}`}
          viewBox="0 0 6 6"
          refX="5"
          refY="3"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L6 3 L0 6 z" fill="rgb(255 255 255 / 0.3)" />
        </marker>
      </defs>
      <rect width={W} height={H} fill={`url(#dots-${uid})`} />

      {links.map((d) => (
        <path
          key={d}
          d={d}
          stroke="rgb(255 255 255 / 0.18)"
          strokeWidth="1"
          fill="none"
          markerEnd={`url(#arrow-${uid})`}
        />
      ))}

      {stages.slice(0, n).map((s, i) => {
        const { x, y } = pos[i]
        const edge =
          i === 0
            ? 'rgb(124 156 255 / 0.5)'
            : i === n - 1
              ? 'rgb(167 139 250 / 0.45)'
              : 'rgb(255 255 255 / 0.12)'
        return (
          <g key={s.label}>
            <rect x={x} y={y} width={BOX_W} height={BOX_H} rx="9" fill="#10131b" stroke={edge} />
            <text x={x + 12} y={y + 24} fill="#F5F5F7" fontSize="12.5" fontWeight="500">
              {s.label}
            </text>
            {s.sub && (
              <text x={x + 12} y={y + 42} fill="#9298A5" fontSize="9" className="font-mono">
                {s.sub}
              </text>
            )}
            <text
              x={x + BOX_W - 10}
              y={y + 16}
              fill="#5d6270"
              fontSize="8"
              textAnchor="end"
              className="font-mono"
            >
              {String(i + 1).padStart(2, '0')}
            </text>
          </g>
        )
      })}

      {links.map((d, i) => (
        <circle key={`p${i}`} r="4.5" fill={`url(#pk-${uid})`}>
          <animateMotion
            dur="1.4s"
            begin={`${i * 0.7}s`}
            repeatCount="indefinite"
            path={d}
          />
        </circle>
      ))}
    </svg>
  )
}
