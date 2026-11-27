import { gsap, useGsap } from '../lib/gsap'
import Tello from '../components/Tello'
import Lines from '../components/Lines'
import Eyebrow from '../components/Eyebrow'
import './ChapterNoise.css'

// [label, x%, y%, rotate, kind]
const NOISE = [
  ['Flash sale', 58, 6, -2, 'pill'],
  ['Click here', 26, 13, -4, 'pill'],
  ['', 20, 26, 5, 'card'],
  ['★', 46, 25, 0, 'icon'],
  ['+99 notifications', 64, 40, 4, 'pill'],
  ['▶', 87, 31, 0, 'icon'],
  ['Trending #42', 2, 46, 3, 'pill'],
  ['Swipe up', 73, 55, -5, 'pill'],
  ['50% OFF today', 87, 63, 6, 'pill'],
  ['✉', 20, 61, 0, 'icon'],
  ['New post', 1, 73, 1, 'pill'],
  ['Buy now →', 19, 76, -4, 'pill'],
  ['🔔', 76, 77, 0, 'icon'],
  ['♥', 42, 90, 0, 'icon'],
  ['Sponsored', 56, 89, -4, 'pill'],
  ['', 15, 94, -4, 'card'],
  ['', 76, 87, 0, 'card'],
  ['Limited offer!', 48, 107, -4, 'pill'],
]

export default function ChapterNoise() {
  const scope = useGsap((el) => {
    const q = gsap.utils.selector(el)
    const items = q('.noise__item')

    // idle jitter on the inner node so it never fights the scrubbed outer transform
    q('.noise__item > *').forEach((n, i) => {
      gsap.to(n, {
        y: gsap.utils.random(-14, 14),
        x: gsap.utils.random(-10, 10),
        rotate: gsap.utils.random(-4, 4),
        duration: gsap.utils.random(1.6, 2.8),
        ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * 0.07,
      })
    })
    gsap.to(q('.noise__question'), { y: -10, rotate: 8, duration: 1.2, yoyo: true, repeat: -1, ease: 'sine.inOut' })

    gsap.set(q('.ch1__b .line-inner'), { yPercent: 115 })
    gsap.set(q('.ch1__tello-happy'), { autoAlpha: 0 })
    gsap.set(q('.ch1__card'), { autoAlpha: 0, scale: 0.6, rotate: -12, x: 80 })

    // intro as the chapter slides in over the hero
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 75%', once: true } })
      .from(items, { scale: 0.4, autoAlpha: 0, stagger: { each: 0.03, from: 'random' }, duration: 0.8, ease: 'back.out(2)' }, 0)
      .from(q('.ch1__a .line-inner'), { yPercent: 115, stagger: 0.08, duration: 1, ease: 'power4.out' }, 0.1)
      .from(q('.ch1__a-lead'), { autoAlpha: 0, y: 30, duration: 0.8 }, 0.4)

    // pinned for 3.4 screens; the final screen is the overlap with chapter 02 sliding over
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: () => `+=${window.innerHeight * 3.4}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    })

    tl.to({}, { duration: 0.9 })
      // 0.9 → 1.4 : the noise is swept away
      .to(items, {
        x: (i) => (i % 2 ? 1 : -1) * gsap.utils.random(200, 600),
        y: () => gsap.utils.random(-400, 400),
        rotate: () => gsap.utils.random(-60, 60),
        autoAlpha: 0,
        filter: 'blur(6px)',
        stagger: { each: 0.012, from: 'center' },
        duration: 0.55,
        ease: 'power2.in',
      }, 0.9)
      .to(q('.noise__question'), { autoAlpha: 0, scale: 0, duration: 0.2 }, 0.9)
      .to(q('.ch1__a .line-inner'), { yPercent: -115, stagger: 0.04, duration: 0.3, ease: 'power2.in' }, 1.0)
      .to(q('.ch1__a-lead'), { autoAlpha: 0, y: -20, duration: 0.25 }, 1.0)
      // 1.35 → 2.0 : your story
      .to(q('.ch1__b .line-inner'), { yPercent: 0, stagger: 0.07, duration: 0.4, ease: 'power3.out' }, 1.35)
      .to(q('.ch1__tello-sad'), { autoAlpha: 0, duration: 0.15 }, 1.35)
      .to(q('.ch1__tello-happy'), { autoAlpha: 1, duration: 0.15 }, 1.35)
      .to(q('.ch1__tello'), { xPercent: -45, duration: 0.5, ease: 'power2.inOut' }, 1.3)
      .to(q('.ch1__card'), { autoAlpha: 1, scale: 1, rotate: -1.5, x: 0, duration: 0.5, ease: 'back.out(1.5)' }, 1.5)
      .to({}, { duration: 0.5 })
      // 2.4 → 3.4 : chapter 02 slides over; this one sinks back
      .to(q('.ch1__inner'), { scale: 0.9, autoAlpha: 0.35, duration: 1, ease: 'power1.in' }, 2.4)
  })

  return (
    <section className="ch1" id="chapter-01" ref={scope} aria-label="Chapter 01, The Noise">
      <div className="ch1__inner">
        <div className="ch1__text">
          <Eyebrow label="Chapter 01" name="The Noise" className="c-teal" />
          <div className="ch1__headings">
            <div className="ch1__a">
              <Lines
                className="display h-lg ch1__title"
                lines={['Every day, your', 'audience scrolls past', <><em>thousands</em> of brands.</>]}
              />
              <p className="lead ch1__a-lead">
                Posts, reels, offers, notifications. Content without a story blurs into noise and is forgotten in a second.
              </p>
            </div>
            <div className="ch1__b" aria-hidden="false">
              <Lines
                as="h3"
                className="display h-lg ch1__title"
                lines={["Yours doesn't", 'have to be', <em className="c-teal" key="o">one of them.</em>]}
              />
            </div>
          </div>
        </div>

        <div className="noise" aria-hidden="true">
          {NOISE.map(([label, x, y, r, kind], i) => (
            <div className={`noise__item noise__item--${kind} ${i % 3 === 2 ? 'noise__item--lite' : ''}`} key={i} style={{ left: `${x}%`, top: `${y}%`, rotate: `${r}deg` }}>
              {kind === 'card' ? (
                <div className="noise__card"><i /><b /><b /></div>
              ) : (
                <span>{label}</span>
              )}
            </div>
          ))}

          <div className="ch1__tello">
            <span className="noise__question">?</span>
            <Tello pose="sad" className="ch1__tello-sad" title="Tello, lost in the noise" />
            <Tello pose="point" className="ch1__tello-happy" title="Tello, pointing at your story" />
          </div>

          <div className="ch1__card">
            <span className="ch1__card-eyebrow">Chapter 02 →</span>
            <span className="ch1__card-title">Your story <span className="ch1__spark">✦</span></span>
          </div>
        </div>

        <span className="section-label">Ch. 01 — The Noise</span>
      </div>
    </section>
  )
}
