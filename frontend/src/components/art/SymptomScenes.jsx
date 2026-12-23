/*
 * Six small animated stories, one per symptom (movement in about.css, classes "ss-").
 */

const Person = ({ x, y, skin = '#fcd9b6', hair = '#cbd5e1', shirt = '#6d5dfc', flip = false, old = true }) => (
  <g transform={`translate(${x} ${y}) ${flip ? 'scale(-1 1)' : ''}`}>
    <path d="M-26 70 C-26 40 26 40 26 70Z" fill={shirt} />
    <rect x="-6" y="22" width="12" height="12" fill={skin} />
    <circle cx="0" cy="12" r="17" fill={skin} />
    <path d={old ? 'M-17 8 C-16 -10 16 -10 17 8 C12 -2 -12 -2 -17 8Z' : 'M-17 10 C-18 -12 18 -12 17 10 C14 -4 -10 2 -17 10Z'} fill={hair} />
    {old && <path d="M-11 14 h8 M3 14 h8" stroke="#475569" strokeWidth="1.6" />}
    {old && <circle cx="-7" cy="14" r="4.5" fill="none" stroke="#475569" strokeWidth="1.6" />}
    {old && <circle cx="7" cy="14" r="4.5" fill="none" stroke="#475569" strokeWidth="1.6" />}
    {!old && <><circle cx="-6" cy="13" r="2" fill="#1e293b" /><circle cx="6" cy="13" r="2" fill="#1e293b" /></>}
    <path d="M-5 23 q5 3 10 0" stroke="#9a3412" strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </g>
)

/* 1 – forgets a friend's name and the recent visit */
function Memory() {
  return (
    <svg viewBox="0 0 260 160" className="ss ss-memory">
      <Person x={62} y={70} />
      <Person x={196} y={70} skin="#f1c27d" hair="#1e293b" shirt="#14b8a6" flip old={false} />
      <g transform="translate(196 52)">
        <rect x="-30" y="-14" width="60" height="22" rx="6" fill="#fff" stroke="#14b8a6" strokeWidth="2" />
        {['R', 'a', 'v', 'i'].map((c, i) => (
          <text key={i} x={-15 + i * 10} y="2" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f766e" className={`ss-letter k${i}`}>{c}</text>
        ))}
        <text x="0" y="2" textAnchor="middle" fontSize="14" fontWeight="700" fill="#e11d48" className="ss-q">? ? ?</text>
      </g>
      <g className="ss-think">
        <circle cx="86" cy="58" r="3" fill="#fff" /><circle cx="94" cy="46" r="4.5" fill="#fff" />
        <rect x="84" y="4" width="62" height="36" rx="12" fill="#fff" />
        <rect x="94" y="11" width="24" height="20" rx="3" fill="#c7d2fe" className="ss-photo" />
        <circle cx="106" cy="18" r="4" fill="#fcd9b6" className="ss-photo" />
        <text x="132" y="28" textAnchor="middle" fontSize="16" fontWeight="700" fill="#6d5dfc">?</text>
      </g>
    </svg>
  )
}

/* 2 – asks the same question every two minutes */
function Repeat() {
  const bubble = (y, time, cls) => (
    <g className={`ss-bubble ${cls}`}>
      <rect x="110" y={y} width="104" height="34" rx="14" fill="#fff" />
      <path d={`M114 ${y + 24} l-10 10 l16 -4z`} fill="#fff" />
      <path d={`M128 ${y + 12} h16 l-2 12 h-12z`} fill="#f59e0b" />
      <path d={`M144 ${y + 15} q5 0 4 4 q-1 3 -5 3`} stroke="#f59e0b" strokeWidth="2" fill="none" />
      <text x="166" y={y + 23} fontSize="17" fontWeight="800" fill="#6d5dfc">?</text>
      <text x="206" y={y + 22} textAnchor="end" fontSize="9.5" fontWeight="600" fill="#94a3b8">{time}</text>
    </g>
  )
  return (
    <svg viewBox="0 0 260 160" className="ss ss-repeat">
      <Person x={60} y={84} shirt="#f59e0b" />
      {bubble(8, '10:00', 'b1')}
      {bubble(56, '10:02', 'b2')}
      {bubble(104, '10:04', 'b3')}
    </svg>
  )
}

/* 3 – gets lost on the way home */
function Confusion() {
  return (
    <svg viewBox="0 0 260 160" className="ss ss-confusion">
      <defs><clipPath id="ss-map"><rect width="260" height="160" rx="18" /></clipPath></defs>
      <g clipPath="url(#ss-map)">
      <rect width="260" height="160" rx="18" fill="#ecfeff" />
      <g stroke="#cffafe" strokeWidth="14">
        <path d="M0 40 H260 M0 112 H260 M60 0 V160 M150 0 V160 M222 0 V160" />
      </g>
      <g stroke="#fff" strokeWidth="2" strokeDasharray="6 6"><path d="M0 40 H260 M0 112 H260 M60 0 V160 M150 0 V160 M222 0 V160" /></g>
      {[[14, 6], [92, 58], [180, 58], [92, 124], [180, 6], [236, 124]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={i % 2 ? 40 : 32} height="24" rx="4" fill={['#bae6fd', '#ddd6fe', '#fde68a', '#bbf7d0', '#fecdd3', '#c7d2fe'][i]} />
      ))}
      <g transform="translate(18 118)">
        <path d="M0 14 L14 2 L28 14 V30 H0Z" fill="#6d5dfc" />
        <rect x="10" y="18" width="8" height="12" fill="#fff" />
      </g>
      </g>
      <path id="ss-route" d="M60 128 C60 70 140 120 150 70 C160 24 230 30 222 80 C214 130 120 150 108 96 C98 56 180 50 186 100"
        fill="none" stroke="#f43f5e" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" className="ss-route" />
      <g>
        <path d="M0 -18 c-8 0 -13 6 -13 12 c0 9 13 20 13 20 s13 -11 13 -20 c0 -6 -5 -12 -13 -12z" fill="#f43f5e" />
        <circle cx="0" cy="-6" r="4.5" fill="#fff" />
        <animateMotion dur="7s" repeatCount="indefinite" rotate="0"><mpath href="#ss-route" /></animateMotion>
      </g>
      <g transform="translate(232 26)">
        <circle r="18" fill="#fff" stroke="#0f766e" strokeWidth="2.5" />
        <g className="ss-needle"><path d="M0 -13 L4 0 L0 13 L-4 0Z" fill="#f43f5e" /><path d="M0 0 L4 0 L0 13 L-4 0Z" fill="#334155" /></g>
      </g>
    </svg>
  )
}

/* 4 – loses words while writing */
function Language() {
  return (
    <svg viewBox="0 0 260 160" className="ss ss-language">
      <g transform="rotate(-3 130 80)">
        <rect x="28" y="12" width="204" height="138" rx="10" fill="#fff" />
        <rect x="28" y="12" width="18" height="138" rx="8" fill="#ede9fe" />
        {[12, 34, 56, 78, 100, 122].map((d) => <circle key={d} cx="37" cy={d + 18} r="3" fill="#c4b5fd" />)}
        <g stroke="#e0e7ff" strokeWidth="1.5">{[42, 66, 90, 114, 138].map((y) => <path key={y} d={`M56 ${y} H220`} />)}</g>
        <rect x="58" y="30" width="52" height="8" rx="4" fill="#6d5dfc" opacity=".8" />
        <rect x="116" y="30" width="34" height="8" rx="4" fill="#6d5dfc" opacity=".8" />
        <rect x="156" y="30" width="40" height="8" rx="4" fill="#6d5dfc" opacity=".8" />
        <rect x="58" y="54" width="30" height="8" rx="4" fill="#6d5dfc" opacity=".8" />
        {['W', 'O', 'R', 'D'].map((c, i) => (
          <g key={c} className={`ss-tile t${i}`}>
            <rect x={96 + i * 26} y="70" width="22" height="24" rx="5" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
            <text x={107 + i * 26} y="87" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">{c}</text>
          </g>
        ))}
        <text x="66" y="90" fontSize="18" fontWeight="800" fill="#f43f5e" className="ss-dots">…</text>
        <rect x="58" y="104" width="44" height="8" rx="4" fill="#6d5dfc" opacity=".35" />
        <rect x="108" y="104" width="22" height="8" rx="4" fill="#6d5dfc" opacity=".2" />
      </g>
      <g className="ss-pen">
        <path d="M206 96 l14 14 l-40 40 l-18 4 l4 -18z" fill="#6d5dfc" />
        <path d="M166 136 l14 14" stroke="#4c1d95" strokeWidth="2" />
        <path d="M162 154 l4 -18 l14 14z" fill="#fde68a" />
      </g>
    </svg>
  )
}

/* 5 – mood swings: sunshine to storm */
function Mood() {
  return (
    <svg viewBox="0 0 260 160" className="ss ss-mood">
      <rect width="260" height="160" rx="18" className="ss-sky" />
      <g className="ss-sun">
        <circle cx="54" cy="44" r="18" fill="#fde047" />
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2
          return <line key={i} x1={54 + Math.cos(a) * 24} y1={44 + Math.sin(a) * 24} x2={54 + Math.cos(a) * 31} y2={44 + Math.sin(a) * 31} stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
        })}
      </g>
      <g className="ss-storm">
        <path d="M168 50 a16 16 0 0 1 30 -8 a13 13 0 0 1 24 10 a12 12 0 0 1 -2 24 h-48 a13 13 0 0 1 -4 -26z" fill="#64748b" />
        <path d="M196 78 l-10 18 h10 l-6 16 l18 -24 h-10 l6 -10z" fill="#facc15" className="ss-bolt" />
        {[178, 210, 226].map((x, i) => <line key={x} x1={x} y1="82" x2={x - 5} y2="94" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" className="ss-rain" style={{ animationDelay: `${i * 0.25}s` }} />)}
      </g>
      <circle cx="130" cy="92" r="46" stroke="rgba(0,0,0,.06)" strokeWidth="3">
        <animate attributeName="fill" values="#fde68a;#fde68a;#c7d2fe;#c7d2fe;#fde68a" keyTimes="0;.38;.5;.88;1" dur="6s" repeatCount="indefinite" />
      </circle>
      <circle cx="108" cy="104" r="8" fill="#fb7185" opacity=".35" />
      <circle cx="152" cy="104" r="8" fill="#fb7185" opacity=".35" />
      <circle cx="114" cy="86" r="4.5" fill="#1e293b" /><circle cx="146" cy="86" r="4.5" fill="#1e293b" />
      <path stroke="#1e293b" strokeWidth="3" strokeLinecap="round" fill="none">
        <animate attributeName="d" dur="6s" repeatCount="indefinite" keyTimes="0;.38;.5;.88;1"
          values="M104 72 l14 -4 M142 68 l14 4;M104 72 l14 -4 M142 68 l14 4;M104 68 l14 6 M142 74 l14 -6;M104 68 l14 6 M142 74 l14 -6;M104 72 l14 -4 M142 68 l14 4" />
      </path>
      <path stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" fill="none">
        <animate attributeName="d" dur="6s" repeatCount="indefinite" keyTimes="0;.38;.5;.88;1"
          values="M112 108 Q130 126 148 108;M112 108 Q130 126 148 108;M112 118 Q130 102 148 118;M112 118 Q130 102 148 118;M112 108 Q130 126 148 108" />
      </path>
    </svg>
  )
}

/* 6 – keys in the fridge, kettle boiling over */
function Tasks() {
  return (
    <svg viewBox="0 0 260 160" className="ss ss-tasks">
      <rect width="260" height="160" rx="18" fill="#f0fdf4" />
      <path d="M0 132 H260 V142 a18 18 0 0 1 -18 18 H18 a18 18 0 0 1 -18 -18Z" fill="#d1fae5" />
      {/* fridge */}
      <rect x="28" y="20" width="84" height="122" rx="10" fill="#e2e8f0" />
      <rect x="34" y="26" width="72" height="110" rx="6" fill="#f8fafc" />
      <path d="M34 66 H106 M34 100 H106" stroke="#cbd5e1" strokeWidth="3" />
      <rect x="42" y="44" width="16" height="20" rx="3" fill="#86efac" />
      <rect x="62" y="50" width="14" height="14" rx="7" fill="#fca5a5" />
      <rect x="44" y="80" width="26" height="18" rx="4" fill="#fde68a" />
      <g className="ss-keys">
        <circle cx="88" cy="88" r="7" fill="none" stroke="#f59e0b" strokeWidth="3.5" />
        <path d="M95 88 h12 m-4 0 v6 m-4 -6 v5" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <circle cx="88" cy="88" r="16" fill="#fde047" opacity=".35" className="ss-keyglow" />
      </g>
      <g className="ss-door">
        <rect x="112" y="20" width="12" height="122" rx="4" fill="#cbd5e1" />
      </g>
      {/* stove and kettle */}
      <rect x="150" y="104" width="92" height="30" rx="6" fill="#334155" />
      <ellipse cx="196" cy="104" rx="26" ry="4" fill="#f97316" className="ss-burner" />
      <path d="M172 102 C170 74 222 74 220 102Z" fill="#6d5dfc" />
      <path d="M220 90 L238 78" stroke="#6d5dfc" strokeWidth="6" strokeLinecap="round" />
      <path d="M182 76 C182 62 210 62 210 76" stroke="#475569" strokeWidth="4" fill="none" />
      <g className="ss-steam2" stroke="#94a3b8" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M240 72 q-6 -8 0 -16 q6 -8 0 -16" /><path d="M250 76 q-6 -8 0 -16" />
      </g>
      <g className="ss-alert" transform="translate(196 38)">
        <circle r="13" fill="#f43f5e" />
        <text y="5.5" textAnchor="middle" fontSize="17" fontWeight="800" fill="#fff">!</text>
      </g>
    </svg>
  )
}

const SCENES = { memory: Memory, repeat: Repeat, confusion: Confusion, language: Language, mood: Mood, tasks: Tasks }
export default function SymptomScene({ type }) {
  const Scene = SCENES[type]
  return Scene ? <Scene /> : null
}
