import { useMemo } from 'react'

/*
 * Hero picture for the About page: four photos from a life.
 * The old ones stay sharp; the most recent one keeps dissolving into pixels –
 * in Alzheimer's, recent memories fade first.
 */

const Wedding = () => (
  <svg viewBox="0 0 160 120">
    <defs>
      <linearGradient id="ml-sunset" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fda4af" /><stop offset=".6" stopColor="#fdba74" /><stop offset="1" stopColor="#fde68a" />
      </linearGradient>
    </defs>
    <rect width="160" height="120" fill="url(#ml-sunset)" />
    <circle cx="80" cy="74" r="26" fill="#fff7ed" opacity=".7" />
    <path d="M0 96 Q40 88 80 94 T160 92 V120 H0Z" fill="#c2410c" opacity=".35" />
    <path d="M22 120 V60 Q22 30 50 26 M138 120 V60 Q138 30 110 26 M50 26 Q80 12 110 26" stroke="#be123c" strokeWidth="4" fill="none" />
    {[34, 44, 56, 68, 80, 92, 104, 116, 126].map((x, i) => (
      <circle key={x} cx={x} cy={22 + Math.abs(80 - x) * 0.12 + (i % 2) * 2} r="3.2" fill={i % 2 ? '#facc15' : '#f97316'} />
    ))}
    {/* bride */}
    <circle cx="66" cy="58" r="9" fill="#7c2d12" />
    <circle cx="66" cy="60" r="7.5" fill="#fcd9b6" />
    <path d="M52 112 L58 72 Q66 66 74 72 L80 112Z" fill="#dc2626" />
    <path d="M58 72 Q66 80 74 72" stroke="#facc15" strokeWidth="2.5" fill="none" />
    {/* groom */}
    <circle cx="96" cy="56" r="7.5" fill="#fcd9b6" />
    <path d="M88 50 Q96 42 104 50 Z" fill="#f59e0b" />
    <path d="M86 112 V72 Q96 64 106 72 V112Z" fill="#fef3c7" />
    <path d="M90 74 Q96 86 102 74" stroke="#f472b6" strokeWidth="3" fill="none" />
    <path d="M74 84 Q82 80 88 84" stroke="#fcd9b6" strokeWidth="4" strokeLinecap="round" fill="none" />
    <path d="M80 40 c-3 -5 -10 -2 -8 3 c1 3 8 7 8 7 s7 -4 8 -7 c2 -5 -5 -8 -8 -3z" fill="#e11d48" className="ml-heart" />
  </svg>
)

const Home = () => (
  <svg viewBox="0 0 160 120">
    <rect width="160" height="120" fill="#bae6fd" />
    <circle cx="130" cy="24" r="12" fill="#fde047" />
    <g className="ml-cloud"><ellipse cx="40" cy="24" rx="18" ry="7" fill="#fff" /><ellipse cx="52" cy="20" rx="11" ry="8" fill="#fff" /></g>
    <path d="M0 92 Q80 80 160 92 V120 H0Z" fill="#4ade80" />
    <path d="M0 102 Q80 94 160 104 V120 H0Z" fill="#22c55e" />
    <rect x="46" y="56" width="62" height="42" fill="#fef3c7" />
    <path d="M40 58 L77 30 L114 58Z" fill="#ef4444" />
    <rect x="70" y="72" width="14" height="26" rx="2" fill="#92400e" />
    <rect x="52" y="64" width="12" height="12" rx="1.5" fill="#60a5fa" stroke="#fff" strokeWidth="2" />
    <rect x="90" y="64" width="12" height="12" rx="1.5" fill="#60a5fa" stroke="#fff" strokeWidth="2" />
    <rect x="128" y="70" width="6" height="26" fill="#92400e" />
    <circle cx="131" cy="62" r="16" fill="#16a34a" />
    <circle cx="122" cy="70" r="9" fill="#15803d" />
    <circle cx="70" cy="34" r="0" />
  </svg>
)

const Grandchild = () => (
  <svg viewBox="0 0 160 120">
    <rect width="160" height="120" fill="#ede9fe" />
    <g stroke="#a78bfa" strokeWidth="1"><path d="M20 120 V30" /><path d="M140 120 V30" /></g>
    {[[30, 30, '#f472b6'], [46, 20, '#60a5fa'], [124, 26, '#facc15'], [138, 38, '#34d399']].map(([x, y, c], i) => (
      <g key={i} className="ml-balloon" style={{ animationDelay: `${i * 0.5}s` }}>
        <path d={`M${x} ${y + 12} Q${x + 4} ${y + 30} ${x - 2} ${y + 46}`} stroke="#94a3b8" fill="none" />
        <ellipse cx={x} cy={y} rx="9" ry="11" fill={c} />
      </g>
    ))}
    <rect x="16" y="96" width="128" height="8" rx="2" fill="#c4b5fd" />
    <rect x="52" y="70" width="56" height="26" rx="4" fill="#fbcfe8" />
    <rect x="52" y="70" width="56" height="8" rx="4" fill="#fff" />
    <path d="M52 78 q7 6 14 0 t14 0 t14 0 t14 0" fill="#fff" />
    <rect x="78" y="56" width="4" height="14" fill="#60a5fa" />
    <path d="M80 46 q5 6 0 10 q-5 -4 0 -10z" fill="#f59e0b" className="ml-flame" />
    <circle cx="70" cy="86" r="2" fill="#f43f5e" /><circle cx="90" cy="86" r="2" fill="#f43f5e" />
  </svg>
)

const Yesterday = () => (
  <svg viewBox="0 0 160 120">
    <rect width="160" height="120" fill="#fef3c7" />
    <rect x="18" y="12" width="56" height="52" rx="4" fill="#bfdbfe" stroke="#fff" strokeWidth="4" />
    <path d="M46 12 V64 M18 38 H74" stroke="#fff" strokeWidth="3" />
    <circle cx="122" cy="30" r="15" fill="#fff" stroke="#f59e0b" strokeWidth="3" />
    <path d="M122 30 V21 M122 30 L129 33" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
    <rect x="0" y="84" width="160" height="36" fill="#d6a76c" />
    <rect x="0" y="84" width="160" height="5" fill="#b7834a" />
    <path d="M44 70 h26 l-3 16 h-20z" fill="#fff" stroke="#e2e8f0" />
    <path d="M70 74 q7 0 6 6 q-1 5 -7 4" stroke="#e2e8f0" strokeWidth="3" fill="none" />
    <path d="M94 70 h26 l-3 16 h-20z" fill="#fff" stroke="#e2e8f0" />
    <path d="M120 74 q7 0 6 6 q-1 5 -7 4" stroke="#e2e8f0" strokeWidth="3" fill="none" />
    <g className="ml-steam" stroke="#94a3b8" strokeWidth="2" fill="none" strokeLinecap="round">
      <path d="M52 64 q-4 -6 0 -12 q4 -6 0 -12" /><path d="M60 64 q-4 -6 0 -12" />
      <path d="M102 64 q-4 -6 0 -12 q4 -6 0 -12" /><path d="M110 64 q-4 -6 0 -12" />
    </g>
    <ellipse cx="82" cy="98" rx="22" ry="5" fill="#fff" />
    <circle cx="74" cy="95" r="4" fill="#d97706" /><circle cx="84" cy="94" r="4" fill="#d97706" /><circle cx="92" cy="96" r="4" fill="#b45309" />
  </svg>
)

function Pixels() {
  // A grid of paper-coloured squares that appear in random order and cover the photo.
  const cells = useMemo(() => {
    let s = 11
    const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
    return Array.from({ length: 12 * 9 }, () => r())
  }, [])
  return (
    <div className="ml-pixels" aria-hidden="true">
      {cells.map((d, i) => <span key={i} style={{ animationDelay: `${d * 1.4}s` }} />)}
    </div>
  )
}

export default function MemoryLane({ captions, note }) {
  const photos = [
    { Scene: Wedding, year: '1978', cap: captions[0], cls: 'p1' },
    { Scene: Home, year: '1994', cap: captions[1], cls: 'p2' },
    { Scene: Grandchild, year: '2016', cap: captions[2], cls: 'p3' },
    { Scene: Yesterday, year: '', cap: captions[3], cls: 'p4 fading' },
  ]
  return (
    <div className="memory-lane">
      <svg className="ml-thread" viewBox="0 0 460 420" aria-hidden="true">
        <path d="M70 70 C200 20 260 80 360 60 S300 220 120 260 S240 380 370 330" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="2" strokeDasharray="4 7" />
      </svg>
      {photos.map(({ Scene, year, cap, cls }) => (
        <figure key={cls} className={`polaroid ${cls}`}>
          <div className="photo">
            <Scene />
            {cls.includes('fading') && <Pixels />}
          </div>
          <figcaption>
            <span>{cap}</span>
            {year && <b>{year}</b>}
          </figcaption>
          <i className="pin" />
        </figure>
      ))}
      <div className="ml-note">
        <span className="ml-note-dot" />
        {note}
      </div>
    </div>
  )
}
