import { useRef } from 'react'
import { gsap, ScrollTrigger, useGsap } from '../lib/gsap'
import { STEPS } from '../data/services'
import Tello from '../components/Tello'
import Lines from '../components/Lines'
import Eyebrow from '../components/Eyebrow'
import './ChapterStrategy.css'

// desktop node positions (fractions of the section) — troughs & peaks of the story wave
const NODES = [
  [0.104, 0.778],
  [0.3125, 0.556],
  [0.521, 0.778],
  [0.729, 0.556],
  [0.9375, 0.778],
]

function smoothPath(pts) {
  // horizontal-tangent cubic through each point (a calm sine-like wave)
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]
    const [x1, y1] = pts[i]
    const k = (x1 - x0) * 0.5
    d += ` C${x0 + k} ${y0} ${x1 - k} ${y1} ${x1} ${y1}`
  }
  return d
}

function verticalPath(pts) {
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]
    const [x1, y1] = pts[i]
    const k = (y1 - y0) * 0.5
    d += ` C${x0} ${y0 + k} ${x1} ${y1 - k} ${x1} ${y1}`
  }
  return d
}

/** length along `path` where it first reaches the given x (or y when vertical) */
function lengthAt(path, total, target, axis) {
  let lo = 0
  let hi = total
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2
    const pt = path.getPointAtLength(mid)
    if ((axis === 'x' ? pt.x : pt.y) < target) lo = mid
    else hi = mid
  }
  return lo
}

export default function ChapterStrategy({ stackNext = false, label = 'Ch. 03 — Strategy', eyebrow = 'Chapter 03' }) {
  const state = useRef({ len: 1, nodeLens: [] })

  const scope = useGsap((el) => {
    const q = gsap.utils.selector(el)
    const svg = q('.ch3__svg')[0]
    const path = q('.ch3__path')[0]
    const plane = q('.ch3__plane')[0]
    const dots = q('.ch3__dot')
    const steps = q('.ch3__step')
    const field = q('.ch3__field')[0]
    let vertical = false

    const build = () => {
      vertical = window.innerWidth <= 900
      const w = field.clientWidth
      const h = field.clientHeight
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`)
      let pts
      if (!vertical) {
        pts = NODES.map(([x, y]) => [x * w, y * h])
        const lead = [-20, pts[0][1] - h * 0.13]
        const tail = [w + 40, pts[4][1] - h * 0.07]
        path.setAttribute('d', smoothPath([lead, ...pts, tail]))
      } else {
        const fr = field.getBoundingClientRect()
        pts = steps.map((s, i) => {
          const r = s.getBoundingClientRect()
          return [i % 2 ? 46 : 22, r.top - fr.top + 16]
        })
        path.setAttribute('d', verticalPath([[34, 0], ...pts, [34, h]]))
      }
      const len = path.getTotalLength()
      state.current.len = len
      state.current.nodeLens = pts.map(([x, y]) => lengthAt(path, len, vertical ? y : x, vertical ? 'y' : 'x'))
      pts.forEach(([x, y], i) => gsap.set(dots[i], { left: x, top: y }))
      path.style.strokeDasharray = `${len} ${len}`
      render(progress.p)
    }

    const progress = { p: 0 }
    const render = (p) => {
      const { len, nodeLens } = state.current
      path.style.strokeDashoffset = `${len * (1 - p)}`
      const at = Math.max(0.001, p * len)
      const pt = path.getPointAtLength(at)
      const ahead = path.getPointAtLength(Math.min(len, at + 6))
      const ang = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI
      gsap.set(plane, { x: pt.x, y: pt.y, rotation: vertical ? 0 : ang * 0.35 })
      nodeLens.forEach((nl, i) => {
        const on = at >= nl - 2
        dots[i].classList.toggle('is-on', on)
        steps[i].classList.toggle('is-on', on)
      })
    }

    build()
    ScrollTrigger.addEventListener('refreshInit', build)

    gsap.from(q('.ch3__head .line-inner'), {
      yPercent: 115, stagger: 0.08, duration: 1.1, ease: 'power4.out',
      scrollTrigger: { trigger: el, start: 'top 65%', once: true },
    })

    const mm = gsap.matchMedia()
    mm.add('(min-width: 901px)', () => {
      const drawLen = () => window.innerHeight * 2
      const pin = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: () => `+=${drawLen() + (stackNext ? window.innerHeight : 0)}`,
        pin: true,
        invalidateOnRefresh: true,
      })
      gsap.to(progress, {
        p: 1, ease: 'none',
        onUpdate: () => render(progress.p),
        scrollTrigger: { start: () => pin.start, end: () => pin.start + drawLen(), scrub: 0.7, invalidateOnRefresh: true },
      })
      if (stackNext) {
        gsap.to(q('.ch3__inner'), {
          scale: 0.92, autoAlpha: 0.4, ease: 'power1.in',
          scrollTrigger: { start: () => pin.start + drawLen(), end: () => pin.end, scrub: true, invalidateOnRefresh: true },
        })
      }
    })
    mm.add('(max-width: 900px)', () => {
      gsap.to(progress, {
        p: 1, ease: 'none',
        onUpdate: () => render(progress.p),
        scrollTrigger: { trigger: field, start: 'top 75%', end: 'bottom 60%', scrub: 0.5 },
      })
    })

    return () => {
      mm.revert()
      ScrollTrigger.removeEventListener('refreshInit', build)
    }
  })

  return (
    <section className={`ch3 ${stackNext ? '' : 'ch3--solo'}`} ref={scope} aria-label="Chapter 03, Strategy">
      <div className="ch3__inner">
        <div className="ch3__head">
          <Eyebrow label={eyebrow} name="Strategy" className="c-indigo" />
          <Lines className="display h-lg ch3__title" lines={['How a story becomes', <>a <em className="c-indigo">strategy.</em></>]} />
        </div>

        <div className="ch3__field">
          <svg className="ch3__svg" aria-hidden="true">
            <defs>
              <linearGradient id="ch3-grad" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
                <stop offset="0" stopColor="#86C530" />
                <stop offset="0.35" stopColor="#2DB38C" />
                <stop offset="0.6" stopColor="#10A9E3" />
                <stop offset="1" stopColor="#2D2CAB" />
              </linearGradient>
            </defs>
            <path className="ch3__path" stroke="url(#ch3-grad)" />
          </svg>

          {STEPS.map((_, i) => <span className="ch3__dot" key={i} aria-hidden="true" />)}

          <ol className="ch3__steps">
            {STEPS.map((s, i) => (
              <li className={`ch3__step ch3__step--${i}`} key={s.n}>
                <span className="ch3__step-n">Step {s.n}</span>
                <h3 className="display ch3__step-title">{s.title}</h3>
                <p className="ch3__step-text">{s.text}</p>
              </li>
            ))}
          </ol>

          <div className="ch3__plane" aria-hidden="true">
            <Tello pose="plane" title="Tello flying a paper plane" />
          </div>
        </div>

        <span className="section-label">{label}</span>
      </div>
    </section>
  )
}
