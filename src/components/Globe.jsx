import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

const CX = 380
const CY = 400
const R = 270
const LATS = [-60, -30, 0, 30, 60]
const MERIDIANS = 6
const ARCS = [
  'M426 420 C 400 300, 300 230, 196 273',
  'M426 420 C 450 300, 560 210, 620 257',
  'M426 420 C 470 330, 560 430, 556 560',
]
const PINS = [[196, 273], [620, 257], [556, 560]]

/** Rotating wire-globe with arcs from India to the world. */
export default function Globe({ className = '' }) {
  const root = useRef(null)

  useLayoutEffect(() => {
    const el = root.current
    const q = gsap.utils.selector(el)
    const mer = q('.globe__mer')
    let phase = 0
    const tick = (_, dt) => {
      phase += (dt / 1000) * 0.25
      mer.forEach((m, i) => {
        const a = phase + (i * Math.PI) / MERIDIANS
        m.setAttribute('rx', Math.abs(Math.cos(a)) * R)
        m.style.opacity = 0.35 + 0.65 * Math.abs(Math.sin(a + Math.PI / 2)) * (Math.sin(a) > 0 ? 1 : 0.45)
      })
    }
    tick(0, 0)
    const reduced = prefersReducedMotion()
    const ctx = gsap.context(() => {
      if (!reduced) gsap.ticker.add(tick)
      const arcs = q('.globe__arc')
      arcs.forEach((a) => {
        const len = a.getTotalLength()
        gsap.set(a, { strokeDasharray: len, strokeDashoffset: len })
      })
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 75%', once: true } })
      tl.from(q('.globe__sphere'), { scale: 0.6, autoAlpha: 0, transformOrigin: '50% 50%', duration: 1.2, ease: 'power3.out' })
        .from(q('.globe__orbit'), { rotate: -90, autoAlpha: 0, transformOrigin: '50% 50%', duration: 1.4 }, 0)
        .from(q('.globe__india'), { scale: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(3)' }, 0.6)
        .to(arcs, { strokeDashoffset: 0, duration: 1.2, stagger: 0.25, ease: 'power2.inOut' }, 0.8)
        .from(q('.globe__pin'), { scale: 0, transformOrigin: '50% 50%', stagger: 0.25, duration: 0.5, ease: 'back.out(3)' }, 1.5)
        .from(el.parentElement.querySelectorAll('.globe-label'), { scale: 0.6, autoAlpha: 0, stagger: 0.2, duration: 0.6, ease: 'back.out(2)' }, 1.2)
      if (!reduced) {
        q('.globe__pulse').forEach((p, i) => {
          gsap.to(p, {
            motionPath: { path: ARCS[i], alignOrigin: [0.5, 0.5] },
            duration: 2.6, repeat: -1, delay: 2.4 + i * 0.6, ease: 'power1.inOut',
          })
        })
        gsap.to(q('.globe__ring'), { scale: 1.8, autoAlpha: 0, transformOrigin: '50% 50%', duration: 1.8, repeat: -1, ease: 'power2.out' })
        gsap.to(q('.globe__orbit'), { rotate: 360, transformOrigin: '50% 50%', duration: 120, repeat: -1, ease: 'none' })
      }
    }, el)
    return () => {
      gsap.ticker.remove(tick)
      ctx.revert()
    }
  }, [])

  return (
    <svg ref={root} className={`globe ${className}`} viewBox="0 0 760 800" aria-hidden="true">
      <defs>
        <radialGradient id="globe-fill" cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#1c2f86" />
          <stop offset="1" stopColor="#111a58" />
        </radialGradient>
        <clipPath id="globe-clip"><circle cx={CX} cy={CY} r={R} /></clipPath>
      </defs>
      <circle className="globe__orbit" cx={CX} cy={CY} r={330} fill="none" stroke="#86C530" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      <g className="globe__sphere">
        <circle cx={CX} cy={CY} r={R} fill="url(#globe-fill)" stroke="#1E6FB8" strokeWidth="2" />
        <g clipPath="url(#globe-clip)" fill="none" stroke="#1E6FB8" strokeWidth="1.6">
          {LATS.map((lat) => {
            const rad = (lat * Math.PI) / 180
            return <ellipse key={lat} cx={CX} cy={CY + R * Math.sin(rad)} rx={R * Math.cos(rad)} ry={46 * Math.cos(rad)} />
          })}
          {Array.from({ length: MERIDIANS }).map((_, i) => (
            <ellipse className="globe__mer" key={i} cx={CX} cy={CY} rx={R} ry={R} />
          ))}
          <path d={`M${CX} ${CY - R} V${CY + R}`} />
        </g>
      </g>
      <g fill="none" stroke="#86C530" strokeWidth="3.5" strokeLinecap="round">
        {ARCS.map((d, i) => <path className="globe__arc" key={i} d={d} />)}
      </g>
      {PINS.map(([x, y], i) => (
        <g className="globe__pin" key={i}>
          <circle cx={x} cy={y} r="13" fill="#10A9E3" />
          <circle cx={x} cy={y} r="5" fill="#fff" />
        </g>
      ))}
      {ARCS.map((_, i) => <circle className="globe__pulse" key={i} r="5" fill="#E9FFC8" cx="0" cy="0" />)}
      <g className="globe__india">
        <circle className="globe__ring" cx="426" cy="420" r="38" fill="none" stroke="#86C530" strokeWidth="2" />
        <circle cx="426" cy="420" r="38" fill="none" stroke="#86C530" strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="426" cy="420" r="15" fill="#86C530" />
        <circle cx="426" cy="420" r="6" fill="#0B0E2E" />
      </g>
    </svg>
  )
}
