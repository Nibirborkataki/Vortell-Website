import { gsap, useGsap } from '../lib/gsap'
import Magnetic from '../components/Magnetic'
import { TLink } from '../components/Transition'
import { Arrow } from '../components/Icons'
import './WebAppDev.css'

const OFFERS = [
  { t: 'Websites', d: 'Brand and campaign websites that load fast, rank well and tell your story.' },
  { t: 'Web apps', d: 'Dashboards, portals and booking systems built around how your team works.' },
  { t: 'Mobile apps', d: 'iOS and Android apps with one codebase, from MVP to the app stores.' },
  { t: 'E-commerce', d: 'Online stores with smooth checkout, payments and inventory built in.' },
  { t: 'UI / UX design', d: 'Research, wireframes and prototypes before a single line of code.' },
  { t: 'Care & growth', d: 'Hosting, updates, SEO and analytics after launch, so nothing goes stale.' },
]

const STEPS = ['Discover', 'Design', 'Build', 'Launch', 'Grow']

const STACK = ['React', 'Next.js', 'React Native', 'Flutter', 'Node.js', 'WordPress', 'Shopify', 'Firebase', 'Figma']

export default function WebAppDev() {
  const scope = useGsap((el) => {
    const q = gsap.utils.selector(el)
    gsap.from(q('.wad__head > *'), {
      y: 50, autoAlpha: 0, stagger: 0.1, duration: 1,
      scrollTrigger: { trigger: el, start: 'top 75%', once: true },
    })
    gsap.from(q('.wad__device'), {
      y: 80, rotate: (i) => (i ? 8 : -4), autoAlpha: 0, stagger: 0.15, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: q('.wad__art')[0], start: 'top 80%', once: true },
    })
    gsap.from(q('.wad__offer'), {
      y: 50, autoAlpha: 0, stagger: 0.08, duration: 0.9,
      scrollTrigger: { trigger: q('.wad__offers')[0], start: 'top 85%', once: true },
    })
    gsap.from(q('.wad__step'), {
      y: 30, autoAlpha: 0, stagger: 0.1, duration: 0.8,
      scrollTrigger: { trigger: q('.wad__steps')[0], start: 'top 90%', once: true },
    })
    // browser mock: lines type in on a loop
    gsap.fromTo(q('.wad__code i'), { scaleX: 0 }, {
      scaleX: 1, transformOrigin: '0 50%', stagger: 0.25, duration: 0.6, ease: 'power2.out',
      repeat: -1, repeatDelay: 1.5,
    })
  })

  return (
    <section className="wad on-dark" id="web-app-development" ref={scope} aria-labelledby="wad-title">
      <div className="wad__top">
        <div className="wad__head">
          <span className="eyebrow c-lime">New craft · 07</span>
          <h2 className="display h-md wad__title" id="wad-title">
            Web &amp; App <em className="c-lime">Development.</em>
          </h2>
          <p className="lead">
            Your story deserves a home people can use. We design and build websites, web apps and mobile
            apps that look like your brand and work beautifully on every device.
          </p>
          <div className="wad__cta">
            <Magnetic><TLink to="/contact" className="btn">Build with us <Arrow /></TLink></Magnetic>
          </div>
        </div>

        <div className="wad__art" aria-hidden="true">
          <div className="wad__device wad__browser">
            <div className="wad__bar"><b /><b /><b /><span>vortell.in</span></div>
            <div className="wad__screen">
              <div className="wad__hero-block" />
              <div className="wad__code"><i /><i /><i /><i /></div>
              <div className="wad__cards"><span /><span /><span /></div>
            </div>
          </div>
          <div className="wad__device wad__phone">
            <div className="wad__notch" />
            <div className="wad__app">
              <span className="wad__app-hero" />
              <span /><span /><span />
              <span className="wad__app-btn" />
            </div>
          </div>
        </div>
      </div>

      <ul className="wad__offers">
        {OFFERS.map((o, i) => (
          <li className="wad__offer" key={o.t}>
            <span className="wad__offer-n">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="display wad__offer-t">{o.t}</h3>
            <p>{o.d}</p>
          </li>
        ))}
      </ul>

      <div className="wad__bottom">
        <div>
          <span className="eyebrow c-lime">How we build</span>
          <ol className="wad__steps">
            {STEPS.map((s, i) => (
              <li className="wad__step" key={s}><span>{String(i + 1).padStart(2, '0')}</span>{s}</li>
            ))}
          </ol>
        </div>
        <div>
          <span className="eyebrow c-lime">Our stack</span>
          <ul className="wad__stack">
            {STACK.map((s) => <li className="tag" key={s}>{s}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
