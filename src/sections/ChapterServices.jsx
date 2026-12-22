import { gsap, ScrollTrigger, useGsap } from '../lib/gsap'
import { SERVICES } from '../data/services'
import ServiceCard from '../components/ServiceCard'
import Tello from '../components/Tello'
import Lines from '../components/Lines'
import Eyebrow from '../components/Eyebrow'
import '../components/ServiceCard.css'
import './ChapterServices.css'

const TILT = [-2.5, 1.2, -1, 2, -1.6, 1.4, -1]

export default function ChapterServices() {
  const scope = useGsap((el) => {
    const q = gsap.utils.selector(el)
    const track = q('.ch2__track')[0]
    const cards = q('.svc-card')
    const num = q('.ch2__count-now')[0]
    const fill = q('.ch2__progress i')[0]
    const setCount = (p) => {
      const idx = Math.min(SERVICES.length, Math.floor(p * SERVICES.length) + 1)
      num.textContent = String(idx).padStart(2, '0')
      gsap.set(fill, { scaleX: p })
    }

    gsap.from(q('.ch2__text .line-inner'), {
      yPercent: 115, stagger: 0.08, duration: 1.1, ease: 'power4.out',
      scrollTrigger: { trigger: el, start: 'top 60%', once: true },
    })
    gsap.from(q('.ch2__tello'), {
      y: 120, rotate: 10, autoAlpha: 0, duration: 1.2, ease: 'elastic.out(1, 0.6)',
      scrollTrigger: { trigger: el, start: 'top 40%', once: true },
    })

    const mm = gsap.matchMedia()

    // desktop: pinned horizontal scroll, then strategy slides over
    mm.add('(min-width: 901px)', () => {
      const distance = () => track.scrollWidth - track.parentElement.clientWidth + 80
      const pin = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: () => `+=${distance() + window.innerHeight}`,
        pin: true,
        invalidateOnRefresh: true,
      })
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          start: () => pin.start,
          end: () => pin.start + distance(),
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => setCount(self.progress),
        },
      })
        .to(track, { x: () => -distance(), duration: 1 }, 0)
        .fromTo(cards, { rotate: (i) => TILT[i] * 1.6, y: 30 }, { rotate: (i) => TILT[i], y: 0, duration: 0.35, stagger: 0.12 }, 0)
      // strategy slides over: this chapter sinks back
      gsap.to(q('.ch2__inner'), {
        scale: 0.92, autoAlpha: 0.4, ease: 'power1.in',
        scrollTrigger: { start: () => pin.start + distance(), end: () => pin.end, scrub: true, invalidateOnRefresh: true },
      })
    })

    // mobile: native swipe track, counter follows the scroll position
    mm.add('(max-width: 900px)', () => {
      const scroller = q('.ch2__viewport')[0]
      const onScroll = () => {
        const max = scroller.scrollWidth - scroller.clientWidth
        setCount(max > 0 ? scroller.scrollLeft / max : 0)
      }
      scroller.addEventListener('scroll', onScroll, { passive: true })
      onScroll()
      gsap.from(cards, { y: 60, autoAlpha: 0, stagger: 0.1, duration: 0.9, scrollTrigger: { trigger: scroller, start: 'top 85%', once: true } })
      return () => scroller.removeEventListener('scroll', onScroll)
    })
    return () => mm.revert()
  })

  return (
    <section className="ch2 stack-over" id="chapter-02" ref={scope} aria-label="Chapter 02, Story">
      <div className="ch2__inner">
        <div className="ch2__text">
          <Eyebrow label="Chapter 02" name="Story" />
          <Lines
            className="display h-lg ch2__title"
            lines={['We tell your story', 'in every format', <em key="a">people stop</em>, <em key="b">scrolling for.</em>]}
          />
          <p className="ch2__lead">
            Content-first, from the caption to the campaign. Seven crafts, one studio, one consistent voice.
          </p>
          <div className="ch2__count" aria-hidden="true">
            <span className="ch2__count-now">01</span>
            <span className="ch2__progress"><i /></span>
            <span>{String(SERVICES.length).padStart(2, '0')}</span>
          </div>
          <Tello pose="idea" className="ch2__tello" title="Tello with a bright idea" />
        </div>

        <div className="ch2__viewport">
          <div className="ch2__track">
            {SERVICES.map((s, i) => (
              <ServiceCard key={i} s={s} i={i} total={SERVICES.length} style={{ rotate: `${TILT[i]}deg` }} />
            ))}
          </div>
        </div>

        <span className="section-label">Ch. 02 — Story</span>
      </div>
    </section>
  )
}
