import { gsap, useGsap } from '../lib/gsap'
import { onRevealReady } from '../lib/reveal'
import { revealLines, scrollReveals } from '../lib/anim'
import Lines from '../components/Lines'
import Eyebrow from '../components/Eyebrow'
import Globe from '../components/Globe'
import Tello from '../components/Tello'
import Magnetic from '../components/Magnetic'
import { TLink } from '../components/Transition'
import { Arrow } from '../components/Icons'
import VisionQuote from '../sections/VisionQuote'
import './Experience.css'

const CAST = [
  { color: 'var(--lime)', title: 'Government bodies', text: 'Policy promotion and public communication, in India and abroad.' },
  { color: 'var(--teal)', title: 'Trade & export', text: 'Export promotion, partner search and global visibility.' },
  { color: 'var(--cyan)', title: 'Institutions', text: 'Education, food & agro brands building trust online.' },
  { color: 'var(--indigo)', title: 'Startups & global brands', text: 'Market entry into India, and Indian brands going global.' },
]

export default function Experience() {
  const scope = useGsap((el) => {
    const q = gsap.utils.selector(el)
    gsap.set(q('.xp__hero .line-inner'), { yPercent: 115 })
    gsap.set(q('.xp__fade'), { autoAlpha: 0, y: 30 })
    const off = onRevealReady(() => {
      revealLines(q('.xp__hero .line-inner'), { stagger: 0.1 })
      gsap.to(q('.xp__fade'), { autoAlpha: 1, y: 0, stagger: 0.1, duration: 1, delay: 0.3 })
    })
    scrollReveals(el)
    gsap.from(q('.xp__tello'), {
      y: 80, autoAlpha: 0, duration: 1.2, ease: 'elastic.out(1, 0.6)', delay: 0.6,
      scrollTrigger: { trigger: q('.xp__panel')[0], start: 'top 70%', once: true },
    })
    // the globe panel drifts slower than the page (parallax)
    gsap.to(q('.xp__panel-inner'), {
      yPercent: -8, ease: 'none',
      scrollTrigger: { trigger: q('.xp__hero')[0], start: 'top top', end: 'bottom top', scrub: true },
    })
    return off
  })

  return (
    <div className="xp" ref={scope}>
      <section className="xp__hero section">
        <div className="xp__text">
          <Eyebrow label="Our experience" dash className="c-teal xp__fade" />
          <Lines as="h1" className="display h-lg xp__title" lines={['40+ years of expertise,', 'from ministries to', <em className="c-teal" key="g">global markets.</em>]} />
          <dl className="xp__meta xp__fade">
            <div><dt>Expertise</dt><dd>Brand strategy · Research<br />Export promotion</dd></div>
            <div><dt>Works with</dt><dd>India &amp;<br />international</dd></div>
            <div><dt>Approach</dt><dd>Consulting rigour,<br />AI-powered speed</dd></div>
          </dl>
          <p className="lead xp__lead xp__fade">
            We&apos;ve worked directly with Indian and international government agencies and export promotion
            organisations, so regulated, mission-critical communication is home ground for us.
          </p>
        </div>

        <div className="xp__panel xp__fade">
          <div className="xp__panel-inner">
            <Globe />
            <span className="globe-label" style={{ left: '29%', top: '30%' }}>Market entry</span>
            <span className="globe-label" style={{ left: '56%', top: '26%' }}>Export promotion</span>
            <span className="globe-label globe-label--lime" style={{ left: '52%', top: '59%' }}>India</span>
            <span className="globe-label" style={{ left: '62%', top: '74%' }}>Global visibility</span>
            <Tello pose="wave" className="xp__tello" />
          </div>
        </div>
        <span className="section-label">Our experience</span>
      </section>

      <section className="xp__cast section" aria-labelledby="cast-title">
        <p className="eyebrow c-indigo" id="cast-title" data-reveal>
          <span>Who we work with</span>
          <span className="chapter-name">— the cast of our stories</span>
        </p>
        <div className="cast" data-reveal-stagger>
          {CAST.map((c) => (
            <article className="cast__card" key={c.title}>
              <span className="cast__chip" style={{ background: c.color }} />
              <h3 className="display cast__title">{c.title}</h3>
              <p className="cast__text">{c.text}</p>
            </article>
          ))}
        </div>

        <VisionQuote />

        <div className="xp__next" data-reveal>
          <span className="eyebrow c-teal">Epilogue</span>
          <Magnetic strength={0.15}>
            <TLink to="/contact" className="next-chapter__link xp__next-link" type="pageturn">
              <span className="display">Let&apos;s <em>talk</em></span>
              <span className="next-chapter__arrow"><Arrow size={28} /></span>
            </TLink>
          </Magnetic>
        </div>
      </section>
    </div>
  )
}
