import { useEffect, useRef } from 'react'

/** Flowing wave made of glowing dots (bottom of the login hero). */
export default function DotWave() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    const ROWS = 16, COLS = 90
    const draw = (time) => {
      const t = time / 1000
      ctx.clearRect(0, 0, w, h)
      for (let r = 0; r < ROWS; r++) {
        const depth = r / (ROWS - 1)            // 0 = back row, 1 = front row
        for (let c = 0; c <= COLS; c++) {
          const u = c / COLS
          const x = u * w
          const crest = Math.sin(u * 5.2 + t * 0.7 + depth * 1.4) * 0.5 + Math.sin(u * 2.3 - t * 0.4) * 0.5
          const y = h * (0.42 + depth * 0.5) - crest * h * (0.16 + depth * 0.1)
          const size = 0.8 + depth * 1.7
          // violet on the left, cyan on the right
          const R = Math.round(167 - u * 120), G = Math.round(110 + u * 120), B = 255
          const alpha = (0.3 + depth * 0.7) * Math.min(1, u * 4, (1 - u) * 3 + 0.25)
          ctx.fillStyle = `rgba(${R},${G},${B},${alpha})`
          ctx.beginPath(); ctx.arc(x, y, size, 0, 6.283); ctx.fill()
        }
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [])

  return <canvas ref={ref} className="dot-wave" aria-hidden="true" />
}
