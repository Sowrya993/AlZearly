import { motion } from 'framer-motion'

/*
 * Microscope close-up of two nerve cells.
 *  healthy: signals run down the axon and jump across the synapse.
 *  alz:     amyloid plaques gather, tau tangles form inside the cell,
 *           the axon breaks and the signal dies before it arrives.
 */

const AXON = 'M168 182 C214 168 236 206 284 192 S350 176 384 188'
const AXON_A = 'M168 182 C214 168 236 206 270 196'
const AXON_B = 'M290 190 C320 182 352 178 384 188'

const DENDRITES_A = [
  'M110 160 C90 130 70 120 40 112', 'M70 120 C64 98 56 90 40 80', 'M96 150 C96 110 104 86 100 56',
  'M100 90 C116 80 120 70 136 60', 'M104 206 C86 232 70 244 42 254', 'M72 240 C62 262 60 276 52 296',
  'M120 214 C124 246 118 270 124 300', 'M94 182 C66 184 46 176 20 184',
]
const DENDRITES_B = [
  'M476 168 C496 140 512 128 540 118', 'M500 140 C506 116 520 104 536 92', 'M470 214 C490 240 500 256 530 270',
  'M492 240 C512 244 524 256 540 254', 'M456 156 C452 128 462 100 456 72', 'M488 190 C512 192 530 186 548 194',
  'M446 222 C440 252 448 272 440 304',
]
const TERMINALS = [[398, 170], [404, 190], [398, 210]]
const PLAQUES = [[300, 150, 16], [270, 236, 13], [420, 240, 15], [356, 128, 10], [222, 140, 9], [430, 132, 11]]

function blobPath(cx, cy, r, seed) {
  const n = 8
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2
    const rr = r * (0.74 + 0.34 * Math.abs(Math.sin(i * 1.7 + seed)))
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]
  })
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  const f = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`
  let d = `M${f(mid(pts[n - 1], pts[0]))}`
  pts.forEach((p, i) => { d += ` Q${f(p)} ${f(mid(p, pts[(i + 1) % n]))}` })
  return d + 'Z'
}

export default function NeuronScene({ mode = 'healthy' }) {
  const alz = mode === 'alz'
  const t = { duration: 0.9, ease: [0.22, 1, 0.36, 1] }

  return (
    <svg viewBox="0 0 560 360" className={`neuron-scene ${alz ? 'is-alz' : ''}`} role="img"
      aria-label={alz ? "Nerve cells damaged by Alzheimer's" : 'Healthy nerve cells sending signals'}>
      <defs>
        <radialGradient id="ns-bg" cx="50%" cy="50%" r="70%">
          <stop offset="0" stopColor="#314e80" /><stop offset=".7" stopColor="#223861" /><stop offset="1" stopColor="#182747" />
        </radialGradient>
        <radialGradient id="ns-somaA" cx="40%" cy="35%">
          <stop offset="0" stopColor={alz ? '#b8a6a1' : '#c7d9fb'} /><stop offset="1" stopColor={alz ? '#69554f' : '#6389c9'} />
        </radialGradient>
        <radialGradient id="ns-somaB" cx="40%" cy="35%">
          <stop offset="0" stopColor="#c4dbff" /><stop offset="1" stopColor="#6897d6" />
        </radialGradient>
        <radialGradient id="ns-plaque">
          <stop offset="0" stopColor="#fde68a" /><stop offset=".6" stopColor="#f59e0b" /><stop offset="1" stopColor="#b45309" />
        </radialGradient>
        <filter id="ns-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="ns-blur"><feGaussianBlur stdDeviation="6" /></filter>
        <path id="ns-axon" d={AXON} />
        <path id="ns-axon-a" d={AXON_A} />
      </defs>

      <rect width="560" height="360" fill="url(#ns-bg)" />
      {/* out-of-focus cells in the background */}
      {[[60, 40, 26, '#39598e'], [500, 320, 34, '#305183'], [300, 330, 22, '#4a6b9f'], [520, 40, 18, '#39598e'], [250, 40, 14, '#5f83b6']].map(([x, y, r, c], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={c} opacity=".55" filter="url(#ns-blur)" className="ns-bokeh" style={{ animationDelay: `${i}s` }} />
      ))}

      {/* neuron B (receiving) */}
      <motion.g animate={{ opacity: alz ? 0.45 : 1 }} transition={t}>
        {DENDRITES_B.map((d, i) => <path key={i} d={d} stroke="#83b0e8" strokeWidth={i < 3 ? 5 : 3} strokeLinecap="round" fill="none" opacity=".85" />)}
        <path d="M420 176 C432 170 440 178 448 182 M424 196 C434 194 440 194 446 196 M420 214 C432 212 440 206 448 204" stroke="#83b0e8" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="470" cy="190" r="30" fill="url(#ns-somaB)" />
        <circle cx="464" cy="186" r="11" fill="#305183" opacity=".55" />
      </motion.g>

      {/* neuron A dendrites */}
      {DENDRITES_A.map((d, i) => (
        <path key={i} d={d} stroke={alz ? '#9b8278' : '#90b1e1'} strokeWidth={i < 4 ? 5 : 3.5} strokeLinecap="round" fill="none"
          className="ns-dendrite" style={{ transition: 'stroke .9s' }} />
      ))}

      {/* axon with myelin */}
      {!alz && <>
        <use href="#ns-axon" stroke="#d8e8ff" strokeWidth="4" fill="none" />
        <use href="#ns-axon" stroke="#84a6da" strokeWidth="13" strokeDasharray="22 9" strokeLinecap="round" fill="none" opacity=".75" />
      </>}
      {alz && <>
        <use href="#ns-axon-a" stroke="#ad938b" strokeWidth="4" fill="none" />
        <use href="#ns-axon-a" stroke="#8b726b" strokeWidth="13" strokeDasharray="22 9" strokeLinecap="round" fill="none" opacity=".75" />
        <path d={AXON_B} stroke="#755f58" strokeWidth="3" strokeDasharray="3 8" fill="none" />
        <path d="M268 186 l8 8 M276 186 l-8 8" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" />
      </>}

      {/* axon terminals */}
      {TERMINALS.map(([x, y], i) => (
        <g key={i}>
          <path d={`M384 188 Q${x - 8} ${y} ${x} ${y}`} stroke={alz ? '#755f58' : '#d8e8ff'} strokeWidth="3" fill="none" />
          <circle cx={x} cy={y} r="6" fill={alz ? '#88736a' : '#b1ccf6'} />
        </g>
      ))}

      {/* neuron A cell body */}
      <circle cx="130" cy="182" r="40" fill="url(#ns-somaA)" filter={alz ? undefined : 'url(#ns-glow)'} />
      <circle cx="122" cy="176" r="14" fill={alz ? '#544541' : '#466ba8'} opacity=".7" />
      <circle cx="118" cy="172" r="4" fill="#fff" opacity=".6" />

      {/* tau tangles inside the cell */}
      <motion.g initial={false} animate={{ opacity: alz ? 1 : 0 }} transition={{ ...t, delay: alz ? 0.4 : 0 }}>
        <path d="M108 198 q6 -8 12 0 t12 0 t12 0 M112 206 q6 -8 12 0 t12 0" stroke="#fb7185" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M136 160 q5 7 10 0 t10 0" stroke="#fb7185" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </motion.g>

      {/* signals */}
      {!alz && [0, 0.7, 1.4].map((b) => (
        <circle key={b} r="6" fill="#ecfeff" filter="url(#ns-glow)">
          <animateMotion dur="2.1s" begin={`${b}s`} repeatCount="indefinite"><mpath href="#ns-axon" /></animateMotion>
        </circle>
      ))}
      {alz && [0, 1.2].map((b) => (
        <circle key={b} r="5" fill="#d4e8ff">
          <animateMotion dur="2.4s" begin={`${b}s`} repeatCount="indefinite"><mpath href="#ns-axon-a" /></animateMotion>
          <animate attributeName="opacity" values="1;.8;0" keyTimes="0;.6;1" dur="2.4s" begin={`${b}s`} repeatCount="indefinite" />
        </circle>
      ))}

      {/* neurotransmitters crossing the synapse */}
      {!alz && TERMINALS.map(([x, y], i) => [0, 0.5].map((b) => (
        <circle key={`${i}-${b}`} cx={x + 6} cy={y} r="2.6" fill="#8fbef6">
          <animate attributeName="cx" values={`${x + 6};${x + 26}`} dur="1s" begin={`${b + i * 0.2}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;0" dur="1s" begin={`${b + i * 0.2}s`} repeatCount="indefinite" />
        </circle>
      )))}

      {/* amyloid plaques */}
      {PLAQUES.map(([cx, cy, r], i) => (
        <motion.g key={i} initial={false} animate={{ scale: alz ? 1 : 0, opacity: alz ? 1 : 0 }}
          transition={{ duration: 0.6, delay: alz ? 0.2 + i * 0.12 : 0 }} style={{ transformOrigin: `${cx}px ${cy}px` }}>
          <circle cx={cx} cy={cy} r={r * 1.6} fill="#f59e0b" opacity=".22" filter="url(#ns-blur)" />
          <path d={blobPath(cx, cy, r, i)} fill="url(#ns-plaque)" />
          <circle cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.22} fill="#fff7d6" opacity=".7" />
        </motion.g>
      ))}

      {/* microscope lens: vignette, crosshair and scale bar */}
      <rect width="560" height="360" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="40" />
      <g stroke="rgba(255,255,255,.16)" strokeWidth="1">
        <path d="M280 14 V34 M280 326 V346 M14 180 H34 M526 180 H546" />
      </g>
      <g transform="translate(468 330)">
        <rect width="60" height="3" fill="rgba(255,255,255,.7)" />
        <text x="30" y="-6" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,.7)">10 µm</text>
      </g>
    </svg>
  )
}

