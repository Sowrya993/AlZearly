/* Tests page hero: a floating diagnostic dashboard with a live brain-wave and lab cards. */
export default function LabHero() {
  const wave = 'M0 60 L30 60 L40 40 L50 80 L60 30 L70 70 L80 60 L120 60 L130 48 L140 72 L150 60 L190 60 L200 20 L210 96 L220 50 L230 60 L270 60 L280 44 L290 76 L300 60 L340 60 L350 36 L360 84 L370 60 L400 60'
  return (
    <div className="lab-hero">
      <div className="lh-ring" />
      <div className="lh-monitor">
        <div className="lh-top"><span /><span /><span /><b>EEG · LIVE</b></div>
        <svg viewBox="0 0 400 120" className="lh-wave" preserveAspectRatio="none">
          {[20, 40, 60, 80, 100].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="rgba(255,255,255,.06)" />)}
          <g className="lh-line">
            <path d={wave} fill="none" stroke="#5eead4" strokeWidth="3" strokeLinejoin="round" />
            <path d={wave} transform="translate(400 0)" fill="none" stroke="#5eead4" strokeWidth="3" strokeLinejoin="round" />
          </g>
        </svg>
        <div className="lh-bars">
          {[62, 80, 45, 90, 70, 55, 84].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.15}s` }} />)}
        </div>
        <div className="lh-score">
          <svg viewBox="0 0 44 44">
            <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="5" />
            <circle cx="22" cy="22" r="18" fill="none" stroke="#2ee6cf" strokeWidth="5" strokeDasharray="96 113" strokeLinecap="round" transform="rotate(-90 22 22)" className="lh-ring-fill" />
          </svg>
          <div><b>27/30</b><span>MMSE</span></div>
        </div>
      </div>

      <div className="lh-card c1">
        <svg viewBox="0 0 40 52"><rect x="12" y="2" width="16" height="44" rx="8" fill="#fff" opacity=".9" /><rect x="12" y="22" width="16" height="24" rx="8" fill="#f43f5e" className="lh-liquid" /><rect x="9" y="0" width="22" height="7" rx="3" fill="#a78bfa" />
          <circle cx="20" cy="34" r="2" fill="#fff" className="lh-bubble" /><circle cx="17" cy="40" r="1.5" fill="#fff" className="lh-bubble b2" /></svg>
      </div>
      <div className="lh-card c2">
        <svg viewBox="0 0 56 40">
          {[8, 20, 32].map((y, i) => <g key={y}><rect x="4" y={y - 4} width="8" height="8" rx="2" fill="#2ee6cf" /><rect x="16" y={y - 2} width={32 - i * 6} height="4" rx="2" fill="rgba(255,255,255,.7)" /></g>)}
        </svg>
      </div>
      <div className="lh-card c3">
        <svg viewBox="0 0 60 60">
          <ellipse cx="30" cy="30" rx="22" ry="26" fill="#94a3b8" /><path d="M30 6 V54" stroke="#475569" strokeWidth="2" />
          <path d="M18 22 q4 -5 8 0 M34 22 q4 -5 8 0 M18 38 q4 -5 8 0 M34 38 q4 -5 8 0" stroke="#e2e8f0" strokeWidth="2" fill="none" />
          <rect x="6" y="0" width="48" height="3" fill="#5eead4" className="lh-scan" />
        </svg>
      </div>
      {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className={`lh-dot d${i}`} />)}
    </div>
  )
}
