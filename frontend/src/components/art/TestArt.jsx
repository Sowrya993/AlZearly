import { useId } from 'react'

/*
 * One animated picture for each test (movement in tests.css, classes "ta-").
 * Every picture is 240 x 150 and paints its own background.
 */

function Bg({ a, b }) {
  const id = useId().replace(/:/g, '')
  return (
    <>
      <defs>
        <linearGradient id={`tbg-${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
      </defs>
      <rect width="240" height="150" fill={`url(#tbg-${id})`} />
    </>
  )
}

/* MMSE – a 30-mark question paper being ticked */
const Mmse = () => (
  <>
    <Bg a="#f3efff" b="#ddd6fe" />
    <circle cx="200" cy="30" r="40" fill="#fff" opacity=".35" />
    <g transform="rotate(-6 110 80)">
      <rect x="62" y="18" width="104" height="124" rx="8" fill="#a16207" />
      <rect x="68" y="26" width="92" height="112" rx="4" fill="#fff" />
      <rect x="96" y="12" width="36" height="14" rx="4" fill="#64748b" />
      {[42, 62, 82, 102].map((y, i) => (
        <g key={y}>
          <rect x="76" y={y} width="12" height="12" rx="3" fill="none" stroke="#c4b5fd" strokeWidth="2" />
          <path d={`M78 ${y + 6} l3 3 l6 -7`} stroke="#6d5dfc" strokeWidth="2.6" fill="none" strokeLinecap="round" className={`ta-tick k${i}`} pathLength="1" />
          <rect x="94" y={y + 3} width={52 - (i % 2) * 14} height="6" rx="3" fill="#e9e5ff" />
        </g>
      ))}
      <circle cx="140" cy="124" r="11" fill="#6d5dfc" />
      <text x="140" y="128" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">30</text>
    </g>
    <g className="ta-pencil">
      <path d="M176 64 l12 12 l-38 38 l-16 4 l4 -16z" fill="#facc15" />
      <path d="M134 114 l4 -16 l12 12z" fill="#fde68a" />
      <path d="M176 64 l12 12 l5 -5 l-12 -12z" fill="#f472b6" />
    </g>
  </>
)

/* MoCA – the clock-drawing test and the trail test */
const Moca = () => (
  <>
    <Bg a="#eef2ff" b="#c7d2fe" />
    <rect x="22" y="16" width="120" height="120" rx="10" fill="#fff" />
    <circle cx="82" cy="76" r="40" fill="none" stroke="#4f46e5" strokeWidth="3" className="ta-draw" pathLength="1" />
    {Array.from({ length: 12 }, (_, i) => {
      const a = ((i + 1) / 12) * Math.PI * 2 - Math.PI / 2
      return <text key={i} x={82 + Math.cos(a) * 30} y={80 + Math.sin(a) * 30} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#312e81" className="ta-num" style={{ animationDelay: `${0.8 + i * 0.08}s` }}>{i + 1}</text>
    })}
    <path d="M82 76 L82 56 M82 76 L98 84" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" className="ta-hands" pathLength="1" />
    <g>
      {[[168, 34, '1'], [206, 50, 'A'], [176, 76, '2'], [212, 100, 'B'], [172, 120, '3']].map(([x, y, c], i, arr) => (
        <g key={c}>
          {i > 0 && <line x1={arr[i - 1][0]} y1={arr[i - 1][1]} x2={x} y2={y} stroke="#6366f1" strokeWidth="2.5" className="ta-trail" pathLength="1" style={{ animationDelay: `${i * 0.35}s` }} />}
          <circle cx={x} cy={y} r="11" fill="#fff" stroke="#6366f1" strokeWidth="2" />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#312e81">{c}</text>
        </g>
      ))}
    </g>
  </>
)

/* Neurological exam – reflex hammer and knee kick */
const Neuro = () => (
  <>
    <Bg a="#fdf4ff" b="#f5d0fe" />
    <rect x="20" y="78" width="120" height="16" rx="6" fill="#a21caf" opacity=".25" />
    <path d="M24 70 H118" stroke="#334155" strokeWidth="22" strokeLinecap="round" />
    <g className="ta-shin">
      <path d="M118 70 V126" stroke="#334155" strokeWidth="18" strokeLinecap="round" />
      <path d="M110 132 h26" stroke="#1e293b" strokeWidth="12" strokeLinecap="round" />
    </g>
    <circle cx="118" cy="70" r="12" fill="#fcd9b6" />
    <g className="ta-hammer">
      <path d="M128 84 L196 40" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
      <path d="M118 78 l14 -8 l8 14 l-14 8 z" fill="#f43f5e" />
    </g>
    <g className="ta-spark">
      <path d="M132 94 l8 6 M136 86 l10 0 M130 102 l6 8" stroke="#a21caf" strokeWidth="2.5" strokeLinecap="round" />
    </g>
    <g transform="translate(196 104)">
      <circle r="20" fill="#fff" />
      <path d="M-11 0 h6 l4 -8 l5 16 l4 -8 h6" stroke="#a21caf" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" className="ta-pulse" pathLength="1" />
    </g>
  </>
)

/* Blood tests – vials filling up */
const Blood = () => (
  <>
    <Bg a="#fff1f2" b="#fecdd3" />
    <rect x="44" y="98" width="152" height="12" rx="4" fill="#be123c" opacity=".7" />
    <rect x="44" y="56" width="152" height="8" rx="4" fill="#be123c" opacity=".45" />
    {[72, 108, 144, 180].map((x, i) => (
      <g key={x}>
        <clipPath id={`vial-${i}`}><rect x={x - 11} y="34" width="22" height="92" rx="11" /></clipPath>
        <rect x={x - 11} y="34" width="22" height="92" rx="11" fill="#fff" stroke="#fda4af" strokeWidth="2" />
        <g clipPath={`url(#vial-${i})`}>
          <rect x={x - 11} y="60" width="22" height="70" fill={['#e11d48', '#be123c', '#f43f5e', '#9f1239'][i]} className="ta-fill" style={{ animationDelay: `${i * 0.4}s` }} />
        </g>
        <rect x={x - 13} y="28" width="26" height="12" rx="4" fill={['#a855f7', '#22c55e', '#f59e0b', '#0ea5e9'][i]} />
      </g>
    ))}
    <path d="M108 6 c-6 9 -10 14 -10 19 a10 10 0 0 0 20 0 c0 -5 -4 -10 -10 -19z" fill="#e11d48" className="ta-drop" />
  </>
)

/* CT scan – patient sliding through the ring */
const Ct = () => (
  <>
    <Bg a="#f0f9ff" b="#bae6fd" />
    <rect x="10" y="112" width="220" height="10" rx="5" fill="#0369a1" opacity=".25" />
    <g className="ta-bed">
      <rect x="20" y="96" width="150" height="12" rx="6" fill="#0ea5e9" />
      <path d="M40 96 C40 82 70 80 76 88 L150 88 C160 88 162 96 162 96Z" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2" />
      <circle cx="54" cy="84" r="10" fill="#fcd9b6" />
    </g>
    <circle cx="132" cy="80" r="56" fill="none" stroke="#fff" strokeWidth="26" />
    <circle cx="132" cy="80" r="56" fill="none" stroke="#7dd3fc" strokeWidth="2" strokeDasharray="6 8" className="ta-spin" />
    <circle cx="132" cy="80" r="42" fill="none" stroke="#bae6fd" strokeWidth="2" />
    <rect x="128" y="26" width="8" height="10" rx="2" fill="#0284c7" className="ta-beam" />
    <g transform="translate(212 34)">
      {[0, 1, 2].map((i) => <ellipse key={i} cx="0" cy={i * 14} rx="14" ry="5" fill="none" stroke="#0284c7" strokeWidth="2" className="ta-slice" style={{ animationDelay: `${i * 0.3}s` }} />)}
    </g>
  </>
)

/* MRI – a grey brain slice being scanned */
const Mri = () => (
  <>
    <Bg a="#0f172a" b="#1e293b" />
    <g stroke="rgba(148,163,184,.15)">{[30, 60, 90, 120].map((y) => <path key={y} d={`M0 ${y} H240`} />)}</g>
    <ellipse cx="120" cy="76" rx="56" ry="64" fill="#334155" />
    <ellipse cx="120" cy="76" rx="50" ry="58" fill="#94a3b8" />
    <path d="M120 22 V130" stroke="#334155" strokeWidth="3" />
    {[[-28, -26], [28, -26], [-34, 4], [34, 4], [-26, 34], [26, 34]].map(([dx, dy], i) => (
      <path key={i} d={`M${120 + dx - 12} ${76 + dy} q6 -8 12 0 t12 0`} stroke="#cbd5e1" strokeWidth="3" fill="none" />
    ))}
    <path d="M110 66 q-8 10 0 22 M130 66 q8 10 0 22" stroke="#1e293b" strokeWidth="6" fill="none" strokeLinecap="round" />
    <circle cx="96" cy="100" r="9" fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="3 3" className="ta-mark" />
    <rect x="58" y="0" width="124" height="4" fill="#5eead4" className="ta-scanline" />
    <text x="14" y="20" fontSize="9" fill="#5eead4" fontFamily="monospace">MRI · T1</text>
    <text x="226" y="140" fontSize="9" fill="#5eead4" fontFamily="monospace" textAnchor="end">AX 12/24</text>
  </>
)

/* PET – brain activity heat map */
const Pet = () => {
  const id = useId().replace(/:/g, '')
  return (
    <>
      <Bg a="#111827" b="#312e81" />
      <defs>
        <radialGradient id={`hot-${id}`}><stop offset="0" stopColor="#fef08a" /><stop offset=".4" stopColor="#f97316" /><stop offset=".8" stopColor="#dc2626" stopOpacity=".6" /><stop offset="1" stopColor="#dc2626" stopOpacity="0" /></radialGradient>
        <radialGradient id={`cold-${id}`}><stop offset="0" stopColor="#22d3ee" /><stop offset=".6" stopColor="#2563eb" stopOpacity=".6" /><stop offset="1" stopColor="#1d4ed8" stopOpacity="0" /></radialGradient>
        <clipPath id={`pet-${id}`}><ellipse cx="120" cy="76" rx="52" ry="62" /></clipPath>
      </defs>
      <ellipse cx="120" cy="76" rx="52" ry="62" fill="#1e3a8a" />
      <g clipPath={`url(#pet-${id})`}>
        <circle cx="96" cy="50" r="36" fill={`url(#cold-${id})`} />
        <circle cx="146" cy="110" r="32" fill={`url(#cold-${id})`} />
        <circle cx="140" cy="48" r="30" fill={`url(#hot-${id})`} className="ta-heat" />
        <circle cx="96" cy="104" r="26" fill={`url(#hot-${id})`} className="ta-heat h2" />
        <circle cx="122" cy="78" r="16" fill={`url(#hot-${id})`} className="ta-heat h3" />
      </g>
      <path d="M120 14 V138" stroke="#0f172a" strokeWidth="2" />
      <ellipse cx="120" cy="76" rx="52" ry="62" fill="none" stroke="#a5b4fc" strokeWidth="2" />
      <defs><linearGradient id={`scale-${id}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#1d4ed8" /><stop offset=".5" stopColor="#22d3ee" /><stop offset=".75" stopColor="#f97316" /><stop offset="1" stopColor="#fef08a" /></linearGradient></defs>
      <rect x="206" y="30" width="10" height="90" rx="5" fill={`url(#scale-${id})`} />
    </>
  )
}

/* CSF – fluid from around the spine */
const Csf = () => (
  <>
    <Bg a="#f0fdfa" b="#99f6e4" />
    <path d="M78 10 C88 40 70 70 82 100 C90 120 80 140 84 150" stroke="#5eead4" strokeWidth="26" fill="none" opacity=".5" />
    {[18, 44, 70, 96, 122].map((y, i) => (
      <g key={y}>
        <rect x={60 + (i % 2) * 4} y={y} width="40" height="20" rx="8" fill="#fff" stroke="#14b8a6" strokeWidth="2" />
        <path d={`M${100 + (i % 2) * 4} ${y + 10} h12`} stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      </g>
    ))}
    <g className="ta-needle">
      <path d="M118 84 L170 84" stroke="#64748b" strokeWidth="3" />
      <rect x="170" y="76" width="40" height="16" rx="4" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
      <rect x="174" y="80" width="22" height="8" rx="2" fill="#5eead4" className="ta-syringe" />
      <path d="M210 84 h12 M222 76 v16" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
    </g>
    <path d="M188 110 c-4 6 -7 10 -7 13 a7 7 0 0 0 14 0 c0 -3 -3 -7 -7 -13z" fill="#2dd4bf" className="ta-drip" />
    <rect x="176" y="126" width="24" height="18" rx="4" fill="#fff" stroke="#14b8a6" strokeWidth="2" />
  </>
)

/* APOE – turning DNA helix with the risk gene highlighted */
const Apoe = () => (
  <>
    <Bg a="#fffbeb" b="#fde68a" />
    {Array.from({ length: 13 }, (_, i) => {
      const x = 28 + i * 15
      const hot = i === 6 || i === 7
      return (
        <g key={i} className="ta-rung" style={{ animationDelay: `${-i * 0.18}s` }}>
          <line x1={x} y1="46" x2={x} y2="104" stroke={hot ? '#f43f5e' : '#f59e0b'} strokeWidth={hot ? 4 : 3} strokeLinecap="round" />
          <circle cx={x} cy="46" r="5.5" fill={hot ? '#f43f5e' : '#d97706'} />
          <circle cx={x} cy="104" r="5.5" fill={hot ? '#be123c' : '#92400e'} />
        </g>
      )
    })}
    <rect x="112" y="24" width="36" height="102" rx="12" fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 4" className="ta-gene" />
    <rect x="104" y="128" width="52" height="16" rx="8" fill="#f43f5e" />
    <text x="130" y="140" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">APOE ε4</text>
  </>
)

const ART = { 'MMSE': Mmse, 'MoCA': Moca, 'Neuro exam': Neuro, 'Blood tests': Blood, 'CT scan': Ct, 'MRI scan': Mri, 'PET scan': Pet, 'CSF test': Csf, 'APOE gene': Apoe }

export default function TestArt({ name }) {
  const Art = ART[name] || Mmse
  return (
    <svg viewBox="0 0 240 150" className="test-art" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Art />
    </svg>
  )
}
