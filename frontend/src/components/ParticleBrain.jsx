import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/*
 * A 3D brain made of glowing particles (three.js / WebGL).
 * - two hemispheres with folds, a cerebellum and a brain stem
 * - faint connections between nearby neurons
 * - bright signals travelling along the connections
 * - slowly rotates and tilts towards the mouse
 */

const VERT = `
  attribute float aSize; attribute vec3 aColor; attribute float aPhase;
  uniform float uTime; uniform float uPR;
  varying vec3 vColor; varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 0.55 + 0.45 * sin(uTime * 1.6 + aPhase * 6.2831);
    gl_PointSize = aSize * uPR * (0.7 + 0.5 * tw) * (4.2 / -mv.z);
    vColor = aColor; vAlpha = 0.35 + 0.65 * tw;
  }`
const FRAG = `
  varying vec3 vColor; varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * a * vAlpha);
  }`

function rand(seed) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) / 2147483647)
}

function brainPoints(n, rnd) {
  const pts = []
  const push = (x, y, z, region) => pts.push({ x, y, z, region })
  for (let i = 0; i < n; i++) {
    const r = rnd()
    // spherical direction
    const u = rnd() * 2 - 1
    const th = rnd() * Math.PI * 2
    const s = Math.sqrt(1 - u * u)
    let dx = s * Math.cos(th), dy = u, dz = s * Math.sin(th)
    if (r < 0.8) {
      // cerebrum: one of two hemispheres
      const side = rnd() < 0.5 ? -1 : 1
      const fold = 1 + 0.07 * Math.sin(dz * 11 + dy * 7) * Math.cos(dy * 9 - dz * 4)
      const depth = 0.86 + 0.14 * Math.sqrt(rnd())
      let x = side * 0.06 + side * Math.abs(dx) * 0.68 * fold * depth
      let y = dy * 0.82 * fold * depth
      const z = dz * 1.18 * fold * depth
      if (y < -0.3) y = -0.3 + (y + 0.3) * 0.55 // flatter base
      x += side * 0.02
      push(x, y + 0.12, z, 0)
    } else if (r < 0.93) {
      // cerebellum
      push(dx * 0.5, -0.5 + dy * 0.24, -0.78 + dz * 0.32, 1)
    } else {
      // brain stem
      const t = rnd()
      const a = rnd() * Math.PI * 2
      push(Math.cos(a) * 0.12, -0.35 - t * 0.75, -0.42 + Math.sin(a) * 0.12 + t * 0.12, 2)
    }
  }
  return pts
}

export default function ParticleBrain({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const host = ref.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      return undefined // no WebGL: the CSS glow behind stays visible
    }
    const pr = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(pr)
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50)
    camera.position.set(0, 0.05, 3.55)
    const group = new THREE.Group()
    group.rotation.set(0.12, -Math.PI / 2, 0)
    scene.add(group)

    const rnd = rand(7)
    const pts = brainPoints(3200, rnd)
    const violet = new THREE.Color('#8b7bff')
    const teal = new THREE.Color('#2ee6cf')
    const pink = new THREE.Color('#f472b6')

    const pos = new Float32Array(pts.length * 3)
    const col = new Float32Array(pts.length * 3)
    const size = new Float32Array(pts.length)
    const phase = new Float32Array(pts.length)
    pts.forEach((p, i) => {
      pos.set([p.x, p.y, p.z], i * 3)
      const c = violet.clone().lerp(teal, (p.z + 1.2) / 2.4)
      if (p.region === 1) c.lerp(pink, 0.55)
      col.set([c.r, c.g, c.b], i * 3)
      size[i] = 3.2 + rnd() * 4 + (rnd() < 0.04 ? 5 : 0)
      phase[i] = rnd()
    })
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3))
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1))
    const uniforms = { uTime: { value: 0 }, uPR: { value: pr } }
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, uniforms,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    })
    group.add(new THREE.Points(geo, mat))

    // connections between nearby neurons (only a sample, to stay light)
    const links = []
    for (let i = 0; i < pts.length && links.length < 900; i += 3) {
      for (let k = 0; k < 6; k++) {
        const j = Math.floor(rnd() * pts.length)
        const a = pts[i], b = pts[j]
        const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)
        if (d > 0.08 && d < 0.32) { links.push([i, j]); break }
      }
    }
    const lpos = new Float32Array(links.length * 6)
    links.forEach(([a, b], k) => {
      lpos.set([pts[a].x, pts[a].y, pts[a].z, pts[b].x, pts[b].y, pts[b].z], k * 6)
    })
    const lgeo = new THREE.BufferGeometry()
    lgeo.setAttribute('position', new THREE.BufferAttribute(lpos, 3))
    const lmat = new THREE.LineBasicMaterial({ color: '#8b7bff', transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false })
    group.add(new THREE.LineSegments(lgeo, lmat))

    // travelling signals
    const SIG = 90
    const spos = new Float32Array(SIG * 3)
    const scol = new Float32Array(SIG * 3)
    const ssize = new Float32Array(SIG).fill(9)
    const sphase = new Float32Array(SIG)
    const sig = Array.from({ length: SIG }, (_, i) => {
      const c = new THREE.Color(i % 3 === 0 ? '#ffffff' : '#7ff5e6')
      scol.set([c.r, c.g, c.b], i * 3)
      sphase[i] = rnd()
      return { link: links[Math.floor(rnd() * links.length)], t: rnd(), speed: 0.4 + rnd() * 0.9 }
    })
    const sgeo = new THREE.BufferGeometry()
    sgeo.setAttribute('position', new THREE.BufferAttribute(spos, 3))
    sgeo.setAttribute('aColor', new THREE.BufferAttribute(scol, 3))
    sgeo.setAttribute('aSize', new THREE.BufferAttribute(ssize, 1))
    sgeo.setAttribute('aPhase', new THREE.BufferAttribute(sphase, 1))
    group.add(new THREE.Points(sgeo, mat))

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.position.z = w / h < 1.15 ? 3.55 / (w / h) * 1.05 : 3.55
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()

    const mouse = { x: 0, y: 0 }
    const onMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove)

    const clock = new THREE.Clock()
    let raf
    const frame = () => {
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.elapsedTime
      uniforms.uTime.value = t
      // gentle sway around the side view so it always reads as a brain
      group.rotation.y += ((-Math.PI / 2 + Math.sin(t * 0.35) * 0.5 + mouse.x * 0.3) - group.rotation.y) * 0.05
      group.rotation.x += ((0.12 + mouse.y * 0.25) - group.rotation.x) * 0.04
      group.position.x += (mouse.x * 0.08 - group.position.x) * 0.04
      sig.forEach((s, i) => {
        s.t += dt * s.speed
        if (s.t > 1) { s.t = 0; s.link = links[Math.floor(Math.random() * links.length)] }
        const a = pts[s.link[0]], b = pts[s.link[1]]
        spos[i * 3] = a.x + (b.x - a.x) * s.t
        spos[i * 3 + 1] = a.y + (b.y - a.y) * s.t
        spos[i * 3 + 2] = a.z + (b.z - a.z) * s.t
      })
      sgeo.attributes.position.needsUpdate = true
      renderer.render(scene, camera)
      if (!reduce) raf = requestAnimationFrame(frame)
    }
    frame()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      geo.dispose(); lgeo.dispose(); sgeo.dispose(); mat.dispose(); lmat.dispose()
      renderer.dispose()
      host.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={ref} className={`particle-brain ${className}`} aria-hidden="true" />
}
