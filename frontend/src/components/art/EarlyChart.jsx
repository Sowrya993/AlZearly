import { motion } from 'framer-motion'

/* Memory & thinking over the years: found early and treated vs found late. */
export default function EarlyChart({ labels }) {
  const view = { once: true, amount: 0.45 }
  const GOOD = 'M40 46 C110 52 170 66 230 84 S330 108 380 116'
  const BAD = 'M40 46 C90 58 130 108 190 150 S310 196 380 202'
  return (
    <svg viewBox="0 -6 420 266" className="early-chart" role="img" aria-label={`${labels.with} / ${labels.without}`}>
      <defs>
        <linearGradient id="ec-good" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2ee6cf" stopOpacity=".45" /><stop offset="1" stopColor="#2ee6cf" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ec-bad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fb7185" stopOpacity=".35" /><stop offset="1" stopColor="#fb7185" stopOpacity="0" />
        </linearGradient>
        <filter id="ec-glow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      {[50, 100, 150, 200].map((y) => <line key={y} x1="40" x2="390" y1={y} y2={y} stroke="rgba(255,255,255,.08)" />)}
      {[110, 180, 250, 320].map((x) => <line key={x} x1={x} x2={x} y1="30" y2="220" stroke="rgba(255,255,255,.05)" />)}
      <text x="14" y="125" transform="rotate(-90 14 125)" textAnchor="middle" className="chart-axis">{labels.y}</text>
      <text x="215" y="248" textAnchor="middle" className="chart-axis">{labels.x} →</text>

      <motion.path d={`${GOOD} V220 H40Z`} fill="url(#ec-good)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={view} transition={{ delay: 1.2, duration: 1 }} />
      <motion.path d={`${BAD} V220 H40Z`} fill="url(#ec-bad)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={view} transition={{ delay: 1.5, duration: 1 }} />
      <motion.path d={GOOD} fill="none" stroke="#2ee6cf" strokeWidth="4" strokeLinecap="round" filter="url(#ec-glow)"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={view} transition={{ duration: 1.8, ease: 'easeInOut' }} />
      <motion.path d={BAD} fill="none" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" filter="url(#ec-glow)"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={view} transition={{ duration: 1.8, delay: 0.3, ease: 'easeInOut' }} />

      <motion.g initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={view} transition={{ delay: 1.9 }} style={{ transformOrigin: '380px 160px' }}>
        <circle cx="380" cy="116" r="7" fill="#2ee6cf" /><circle cx="380" cy="116" r="13" fill="#2ee6cf" opacity=".25" className="ec-ping" />
        <circle cx="380" cy="202" r="7" fill="#fb7185" />
        <path d="M398 120 V198" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" strokeDasharray="3 4" />
        <path d="M394 124 l4 -6 l4 6 M394 194 l4 6 l4 -6" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" fill="none" />
      </motion.g>

      <motion.g initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ delay: 0.5 }}>
        <circle cx="46" cy="12" r="5" fill="#2ee6cf" /><text x="58" y="16" className="chart-legend">{labels.with}</text>
        <circle cx="236" cy="12" r="5" fill="#fb7185" /><text x="248" y="16" className="chart-legend">{labels.without}</text>
      </motion.g>
    </svg>
  )
}
