import { gsap, useGsap } from '../lib/gsap'
import { scrollReveals } from '../lib/anim'
import { SERVICES } from '../data/services'
import PageHero from '../sections/PageHero'
import ChapterStrategy from '../sections/ChapterStrategy'
import ServiceCard from '../components/ServiceCard'
import Magnetic from '../components/Magnetic'
import { TLink } from '../components/Transition'
import { Arrow } from '../components/Icons'
import { SectorCards, applySectorMotion } from '../sections/ChapterImpact'
import '../components/ServiceCard.css'
import '../sections/ChapterImpact.css'
import WebAppDev from '../sections/WebAppDev'
import './Services.css'

export default function Services() {
  const scope = useGsap((el) => {
    scrollReveals(el)
    const q = gsap.utils.selector(el)
    q('.svc-grid .svc-card').forEach((c, i) => {
      gsap.from(c, {
        y: 100, rotate: i % 2 ? 3 : -3, autoAlpha: 0, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: c, start: 'top 92%', once: true },
      })
    })
    applySectorMotion(q)
  })

  return (
    <div ref={scope}>
      <PageHero
        eyebrow="Services"
        name="Seven crafts"
        tone="c-lime"
        dark
        lines={['Seven crafts.', 'One studio.', <em className="c-lime" key="v">One voice.</em>]}
        lead="Content-first, from the caption to the campaign. Pick one craft or bring us the whole story."
        pose="idea"
        label="Services"
      />

      <section className="section svc-page">
        <div className="svc-grid">
          {SERVICES.map((s, i) => (s.icon === 'web' ? null : <ServiceCard key={i} s={s} i={i} total={SERVICES.length} />))}
        </div>
      </section>

      <WebAppDev />

      <ChapterStrategy eyebrow="How we work" label="Our process" />

      <section className="section on-dark svc-sectors">
        <p className="eyebrow c-lime" data-reveal>Where we work best</p>
        <h2 className="display h-md svc-sectors__title" data-reveal>Sectors we know <em className="c-lime">inside out.</em></h2>
        <SectorCards />
        <div className="svc-cta" data-reveal>
          <Magnetic><TLink to="/contact" className="btn">Start your story <Arrow /></TLink></Magnetic>
          <Magnetic><TLink to="/gallery" className="btn btn--ghost">See the gallery <Arrow /></TLink></Magnetic>
        </div>
      </section>
    </div>
  )
}
