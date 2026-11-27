import { useRef } from 'react'
import { gsap, useGsap } from '../lib/gsap'
import { onRevealReady } from '../lib/reveal'
import { revealLines } from '../lib/anim'
import { getLenis } from '../lib/smooth'
import Galaxy from '../components/Galaxy'
import Tello from '../components/Tello'
import Lines from '../components/Lines'
import Magnetic from '../components/Magnetic'
import { TLink } from '../components/Transition'
import { Arrow, Play } from '../components/Icons'
import './Hero.css'

export default function Hero() {
  const galaxy = useRef(null)

  const scope = useGsap((el) => {
    const q = gsap.utils.selector(el)
    gsap.set(q('.line-inner'), { yPercent: 115 })
    gsap.set(q('.hero__fade'), { autoAlpha: 0, y: 30 })
    gsap.set(q('.hero__tello'), { autoAlpha: 0, x: 120, rotate: 12 })

    const off = onRevealReady(() => {
      const tl = gsap.timeline()
      tl.add(revealLines(q('.line-inner'), { duration: 1.3, stagger: 0.12 }))
        .to(q('.hero__fade'), { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.45)
        .to(q('.hero__tello'), { autoAlpha: 1, x: 0, rotate: 0, duration: 1.4, ease: 'elastic.out(1, 0.6)' }, 0.6)
    })

    // stacked chapter: hero stays pinned while chapter 01 slides over it
    gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: '+=100%',
        pin: true,
        pinSpacing: false,
        scrub: true,
        onUpdate: (self) => galaxy.current?.setProgress(self.progress),
      },
    })
      .to(q('.hero__content'), { y: -80, autoAlpha: 0.25, ease: 'none' }, 0)
      .to(q('.hero__inner'), { scale: 0.9, ease: 'none' }, 0)
      .to(q('.hero__tello'), { y: -160, rotate: -16, ease: 'none' }, 0)

    // scroll cue line
    gsap.fromTo(q('.hero__scroll-line i'), { yPercent: -100 }, { yPercent: 100, duration: 1.8, repeat: -1, ease: 'power2.inOut' })

    return off
  })

  const begin = () => {
    const target = document.getElementById('chapter-01')
    const lenis = getLenis()
    if (lenis && target) lenis.scrollTo(target, { duration: 1.6 })
    else target?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero on-dark" ref={scope} aria-label="Prologue">
      <div className="hero__inner">
        <Galaxy variant="dark" center={[0.71, 0.53]} mobileCenter={[0.58, 0.8]} apiRef={galaxy} className="hero__galaxy" />

        <div className="hero__content">
          <p className="eyebrow hero__eyebrow hero__fade">
            <span className="dash" />
            <span>Content-first social media studio · Noida, India</span>
          </p>
          <Lines
            as="h1"
            className="display h-xl hero__title"
            lines={['Every brand', 'has a story.', <>We make it <em className="c-lime">heard.</em></>]}
          />
          <p className="lead hero__lead hero__fade">
            We blend 40+ years of combined expertise with AI-powered speed to turn your social media into a
            strategic, predictable growth engine.
          </p>
          <div className="hero__ctas hero__fade">
            <Magnetic>
              <TLink to="/contact" className="btn">Start your story <Arrow /></TLink>
            </Magnetic>
            <Magnetic>
              <button className="btn btn--ghost" onClick={begin}>
                <span className="play-dot"><Play /></span> Watch our story
              </button>
            </Magnetic>
          </div>
        </div>

        <Tello pose="wave" className="hero__tello" />

        <button className="hero__scroll hero__fade" onClick={begin} aria-label="Scroll to begin the story">
          <span>Scroll to begin</span>
          <span className="hero__scroll-line"><i /></span>
        </button>

        <span className="section-label hero__fade">Prologue</span>

        <div className="hero__trust hero__fade">
          <span className="hero__trust-icons" aria-hidden="true">
            <span style={{ background: 'var(--lime)' }}>
              <svg viewBox="0 0 20 20" width="16"><path d="M3 8h14L10 3zM4.5 9.5v6M8 9.5v6M12 9.5v6M15.5 9.5v6M3 17h14" stroke="#0B0E2E" strokeWidth="1.5" fill="none" strokeLinejoin="round" /></svg>
            </span>
            <span style={{ background: 'var(--teal)' }}>
              <svg viewBox="0 0 20 20" width="16"><path d="M2 8l8-4 8 4-8 4zM5.5 9.8v3.7c2.6 2 6.4 2 9 0V9.8" stroke="#0B0E2E" strokeWidth="1.5" fill="none" strokeLinejoin="round" /></svg>
            </span>
            <span style={{ background: 'var(--cyan)' }}>
              <svg viewBox="0 0 20 20" width="16"><path d="M10 18V8M10 8c0-3 2-5 5-5 0 3-2 5-5 5zM10 11c0-2.5-1.8-4-4.5-4 0 2.5 1.8 4 4.5 4z" stroke="#0B0E2E" strokeWidth="1.5" fill="none" strokeLinejoin="round" /></svg>
            </span>
          </span>
          <span>Trusted by government bodies,<br />institutions &amp; growing brands</span>
        </div>
      </div>
    </section>
  )
}
