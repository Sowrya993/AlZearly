import { motion } from 'framer-motion'
import { useId, useMemo } from 'react'

/* A head made of puzzle pieces; more pieces fall out at each stage. */

const HEAD = 'M70 172 C68 152 48 140 48 108 C48 58 84 26 126 28 C168 30 190 62 186 94 L197 114 C199 119 194 121 190 121 L188 136 C188 148 178 150 168 148 L164 172 Z'
const SIZE = 17
const GAP = 2

function tiles() {
  const out = []
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const x = 44 + c * (SIZE + GAP)
      const y = 24 + r * (SIZE + GAP)
      const cx = x + SIZE / 2, cy = y + SIZE / 2
      // keep the tiles whose centre is roughly inside the head
      const inHead = ((cx - 118) / 74) ** 2 + ((cy - 98) / 76) ** 2 < 1.05 || (cx > 170 && cx < 196 && cy > 96 && cy < 150)
      if (inHead && cy < 172) out.push({ x, y, k: out.length })
    }
  }
  return out
}

export default function PuzzleHead({ missing = 4, color = '#22c55e', seed = 1 }) {
  const uid = useId().replace(/:/g, '')
  const all = useMemo(tiles, [])
  const gone = useMemo(() => {
    let s = seed * 97 + 13
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    // pieces near the back/top (memory areas) go first
    const sorted = [...all].sort((a, b) => (a.x + a.y * 0.4 + r() * 70) - (b.x + b.y * 0.4 + r() * 70))
    return new Set(sorted.slice(0, missing).map((t) => t.k))
  }, [all, missing, seed])

  return (
    <svg viewBox="0 0 220 190" className="puzzle-head" aria-hidden="true">
      <defs>
        <clipPath id={`ph-${uid}`}><path d={HEAD} /></clipPath>
        <linearGradient id={`pg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color} stopOpacity=".55" /><stop offset="1" stopColor={color} />
        </linearGradient>
      </defs>
      <path d={HEAD} fill="none" stroke={color} strokeOpacity=".35" strokeWidth="2" strokeDasharray="4 5" />
      <g clipPath={`url(#ph-${uid})`}>
        {all.map((t) => {
          const lost = gone.has(t.k)
          return (
            <g key={t.k}>
              {lost && <rect x={t.x} y={t.y} width={SIZE} height={SIZE} rx="4" fill="none" stroke={color} strokeOpacity=".25" strokeDasharray="3 3" />}
              <motion.rect x={t.x} y={t.y} width={SIZE} height={SIZE} rx="4" fill={`url(#pg-${uid})`}
                initial={{ opacity: 1, y: 0, rotate: 0 }}
                whileInView={lost ? { opacity: 0, y: 46, rotate: (t.k % 2 ? 1 : -1) * 40 } : { opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1, delay: 0.4 + (t.k % 9) * 0.07, ease: 'easeIn' }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
              {!lost && <circle cx={t.x + SIZE / 2} cy={t.y} r="2.6" fill={color} opacity=".9" />}
            </g>
          )
        })}
      </g>
      <path d={HEAD} fill="none" stroke={color} strokeWidth="2.5" />
    </svg>
  )
}
