import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

/*
 * Risk factors placed in orbit around a person.
 * Cycles through the factors by itself until the user picks one.
 */
export default function RiskOrbit({ items, hint }) {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!auto) return undefined
    const id = setInterval(() => setActive((a) => (a + 1) % items.length), 3200)
    return () => clearInterval(id)
  }, [auto, items.length])

  const pick = (i) => { setAuto(false); setActive(i) }
  const cur = items[active]
  const Icon = cur.icon

  return (
    <div className="risk">
      <div className="risk-orbit">
        <div className="ring r1" /><div className="ring r2" /><div className="ring r3" />
        <svg className="risk-lines" viewBox="-200 -200 400 400" aria-hidden="true">
          {items.map((_, i) => {
            const a = (i / items.length) * Math.PI * 2 - Math.PI / 2
            return (
              <line key={i} x1="0" y1="0" x2={Math.cos(a) * 160} y2={Math.sin(a) * 160}
                className={i === active ? 'on' : ''} />
            )
          })}
        </svg>
        <div className="risk-core">
          <AnimatePresence mode="wait">
            <motion.span key={active} className="risk-core-icon" style={{ '--rc': cur.color }}
              initial={{ scale: 0.4, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}>
              <Icon size={44} />
            </motion.span>
          </AnimatePresence>
        </div>
        {items.map((it, i) => {
          const a = (i / items.length) * Math.PI * 2 - Math.PI / 2
          const NodeIcon = it.icon
          return (
            <button key={it.key} type="button" className={`risk-node ${i === active ? 'active' : ''}`}
              style={{ left: `${50 + Math.cos(a) * 40}%`, top: `${50 + Math.sin(a) * 40}%`, '--rc': it.color }}
              onClick={() => pick(i)} onMouseEnter={() => pick(i)} aria-pressed={i === active}>
              <span className="risk-node-icon"><NodeIcon size={22} /></span>
              <span className="risk-node-label">{it.title}</span>
            </button>
          )
        })}
      </div>

      <div className="risk-detail">
        <AnimatePresence mode="wait">
          <motion.div key={active} className="risk-card" style={{ '--rc': cur.color }}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
            <span className="risk-card-num">0{active + 1}</span>
            <span className="risk-card-icon"><Icon size={26} /></span>
            <h3>{cur.title}</h3>
            <p>{cur.text}</p>
          </motion.div>
        </AnimatePresence>
        <div className="risk-dots">
          {items.map((it, i) => (
            <button key={it.key} type="button" aria-label={it.title} className={i === active ? 'on' : ''} onClick={() => pick(i)} />
          ))}
        </div>
        <p className="hint-small">{hint}</p>
      </div>
    </div>
  )
}
