import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { setRevealReady } from '../lib/reveal'
import { stopScroll, startScroll } from '../lib/smooth'
import { VMark, Wordmark, Tagline } from './Logo'
import './Preloader.css'

export default function Preloader() {
  const root = useRef(null)
  const [done, setDone] = useState(false)

  useLayoutEffect(() => {
    const el = root.current
    const q = gsap.utils.selector(el)
    stopScroll()
    const counter = { v: 0 }
    const num = q('.pre__count')[0]
    const reduced = prefersReducedMotion()
    let cancelled = false

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true })
      tl.fromTo(q('.pre__v'), { clipPath: 'inset(0 0 100% 0)', y: -10 }, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 1.1, ease: 'power3.inOut' })
        .fromTo(q('.pre__word'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'power3.inOut' }, '-=0.45')
        .fromTo(q('.pre__tag'), { autoAlpha: 0, y: 10, letterSpacing: '0.3em' }, { autoAlpha: 1, y: 0, duration: 0.7 }, '-=0.35')
        .fromTo(q('.pre__once span'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, stagger: 0.035, duration: 0.4 }, 0.3)
        .to(counter, {
          v: 100, duration: 2.4, ease: 'power2.inOut',
          onUpdate: () => {
            const v = Math.round(counter.v)
            num.textContent = String(v).padStart(3, '0')
            gsap.set(q('.pre__fill'), { scaleX: v / 100 })
          },
        }, 0.1)

      const fontsReady = document.fonts?.ready ?? Promise.resolve()
      fontsReady.then(() => { if (!cancelled) tl.play() })

      tl.eventCallback('onComplete', () => {
        const out = gsap.timeline({
          onComplete: () => {
            startScroll()
            setDone(true)
          },
        })
        out.to(q('.pre__inner'), { y: -40, autoAlpha: 0, duration: 0.6, ease: 'power2.in' })
          .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, '-=0.15')
          .add(() => setRevealReady(true), '-=0.55')
      })
      if (reduced) tl.progress(1)
    }, el)
    return () => {
      cancelled = true
      ctx.revert()
    }
  }, [])

  if (done) return null
  const once = 'Once upon a brand...'.split('')
  return (
    <div className="pre" ref={root} role="status" aria-label="Loading Vortell">
      <div className="pre__inner">
        <div className="pre__logo">
          <VMark className="pre__v" />
          <Wordmark className="pre__word" />
          <Tagline className="pre__tag" />
        </div>
        <div className="pre__track"><span className="pre__fill" /></div>
        <p className="pre__once" aria-hidden="true">
          {once.map((c, i) => <span key={i}>{c === ' ' ? ' ' : c}</span>)}
        </p>
        <span className="pre__count">000</span>
      </div>
    </div>
  )
}
