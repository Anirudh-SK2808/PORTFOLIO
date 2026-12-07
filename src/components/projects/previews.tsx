import type { ReactElement } from 'react'

/**
 * Diagram previews keyed by `preview.id` in data/projects.ts.
 * Use one for a project that has no screenshots, or as a detail-view figure.
 */
export const previews: Record<string, () => ReactElement> = {
  'auction-architecture': AuctionArchitecture,
}

type BoxProps = {
  x: number
  y: number
  w: number
  h: number
  title: string
  sub?: string
  tone?: 'default' | 'accent' | 'violet'
}

function Box({ x, y, w, h, title, sub, tone = 'default' }: BoxProps) {
  const stroke =
    tone === 'accent'
      ? 'rgb(124 156 255 / 0.45)'
      : tone === 'violet'
        ? 'rgb(167 139 250 / 0.4)'
        : 'rgb(255 255 255 / 0.12)'
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#10131b" stroke={stroke} />
      <text x={x + 14} y={y + 26} fill="#F5F5F7" fontSize="13" fontWeight="500">
        {title}
      </text>
      {sub && (
        <text x={x + 14} y={y + 45} fill="#9298A5" fontSize="10.5" className="font-mono">
          {sub}
        </text>
      )}
    </g>
  )
}

function AuctionArchitecture() {
  const edges = [
    'M140 108 V160',
    'M310 108 V160',
    'M500 108 V160',
    'M685 108 V160',
    'M310 224 V280',
    'M230 312 H200',
    'M500 280 V224',
    'M580 312 H610',
    'M120 344 V400',
    'M685 344 V400',
  ]
  const flows = [
    { d: 'M310 108 V160', dur: 2.2, begin: 0 },
    { d: 'M310 224 V280', dur: 1.6, begin: 1.1 },
    { d: 'M230 312 H200', dur: 1, begin: 2.4 },
    { d: 'M580 312 H610', dur: 1, begin: 0.6 },
    { d: 'M685 108 V160', dur: 2.2, begin: 1.6 },
    { d: 'M760 192 H782 V430 H760', dur: 3, begin: 2 },
    { d: 'M685 344 V400', dur: 1.6, begin: 1.4 },
  ]
  const chips = ['ECDH P-256', 'HKDF', 'OPE mask', 'HMAC commit', 'ECDSA sign', 'AES-256-GCM']

  return (
    <svg
      viewBox="0 0 800 480"
      className="h-full w-full font-sans"
      role="img"
      aria-label="System architecture of the privacy-preserving cloud auction"
    >
      <defs>
        <pattern id="aa-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="rgb(255 255 255 / 0.06)" />
        </pattern>
        <radialGradient id="aa-packet">
          <stop offset="0" stopColor="#c7d2ff" />
          <stop offset="1" stopColor="#7c9cff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="aa-client" x1="0" x2="1">
          <stop offset="0" stopColor="rgb(124 156 255 / 0.10)" />
          <stop offset="1" stopColor="rgb(167 139 250 / 0.06)" />
        </linearGradient>
      </defs>
      <rect width="800" height="480" fill="url(#aa-dots)" />

      {/* edges */}
      {edges.map((d) => (
        <path key={d} d={d} stroke="rgb(255 255 255 / 0.16)" strokeWidth="1" fill="none" />
      ))}
      <path
        d="M760 192 H782 V430 H760"
        stroke="rgb(167 139 250 / 0.45)"
        strokeDasharray="3 4"
        fill="none"
      />
      <text
        x="790"
        y="315"
        fill="#a78bfa"
        fontSize="9.5"
        className="font-mono"
        transform="rotate(90 790 315)"
        textAnchor="middle"
      >
        direct PUT · ciphertext
      </text>

      {/* client */}
      <rect
        x="40"
        y="24"
        width="720"
        height="84"
        rx="12"
        fill="url(#aa-client)"
        stroke="rgb(124 156 255 / 0.4)"
      />
      <text x="58" y="50" fill="#F5F5F7" fontSize="13.5" fontWeight="600">
        Browser · secure-bid-hub
      </text>
      <text x="742" y="50" fill="#9298A5" fontSize="10.5" textAnchor="end" className="font-mono">
        React · Web Crypto
      </text>
      {chips.map((c, i) => (
        <g key={c} transform={`translate(${58 + i * 115} 66)`}>
          <rect width="105" height="24" rx="6" fill="rgb(8 9 13 / 0.6)" stroke="rgb(255 255 255 / 0.1)" />
          <text x="52.5" y="16" fill="#c7d2ff" fontSize="10.5" textAnchor="middle" className="font-mono">
            {c}
          </text>
        </g>
      ))}

      {/* services */}
      <Box x={40} y={160} w={160} h={64} title="Firebase Auth" sub="JWT · admin claim" />
      <Box x={230} y={160} w={160} h={64} title="auction-service" sub="Cloud Run · Express" tone="accent" />
      <Box x={420} y={160} w={160} h={64} title="audit-service" sub="Cloud Run · Merkle" tone="accent" />
      <Box x={610} y={160} w={150} h={64} title="Signed URL" sub="V4 · encrypted video" tone="violet" />

      <Box x={40} y={280} w={160} h={64} title="ml-service" sub="Pub/Sub consumer" />
      <Box x={230} y={280} w={160} h={64} title="Pub/Sub" sub="bid-events-v2" />
      <Box x={420} y={280} w={160} h={64} title="Cloud Scheduler" sub="daily · every 5 min" />
      <Box x={610} y={280} w={150} h={64} title="anomaly fn" sub="IsolationForest" tone="violet" />

      {/* data plane */}
      <rect x="40" y="400" width="720" height="60" rx="12" fill="#0d1017" stroke="rgb(255 255 255 / 0.12)" />
      <line x1="400" y1="412" x2="400" y2="448" stroke="rgb(255 255 255 / 0.1)" />
      <text x="58" y="426" fill="#F5F5F7" fontSize="13" fontWeight="500">Firestore</text>
      <text x="58" y="444" fill="#9298A5" fontSize="10.5" className="font-mono">
        masked bids · commitments · audit trails
      </text>
      <text x="418" y="426" fill="#F5F5F7" fontSize="13" fontWeight="500">Cloud Storage</text>
      <text x="418" y="444" fill="#9298A5" fontSize="10.5" className="font-mono">
        *.enc video · merkle roots · proofs
      </text>

      {/* packets */}
      {flows.map((f, i) => (
        <circle key={i} r="5" fill="url(#aa-packet)">
          <animateMotion dur={`${f.dur}s`} begin={`${f.begin}s`} repeatCount="indefinite" path={f.d} />
        </circle>
      ))}
    </svg>
  )
}
