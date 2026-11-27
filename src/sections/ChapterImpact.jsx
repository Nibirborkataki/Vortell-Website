import { gsap, useGsap } from '../lib/gsap'
import Lines from '../components/Lines'
import Eyebrow from '../components/Eyebrow'
import Magnetic from '../components/Magnetic'
import { TLink } from '../components/Transition'
import { Arrow } from '../components/Icons'
import { GovArt, EduArt, AgroArt } from '../components/SectorArt'
import './ChapterImpact.css'

const STATS = [
  { value: 40, suffix: '+', label: ['years of combined', 'team expertise'] },
  { value: 6, suffix: '', label: ['crafts under', 'one roof'] },
  { value: 360, suffix: '°', label: ['digital, social, traditional', '& mixed-media campaigns'] },
  { text: 'AI', label: ['assisted workflows for', 'speed & sharper insight'] },
]

export const SECTORS = [
  { kind: 'Policy · Export promotion', title: 'Government & Trade', tag: 'Mission-critical', cls: 'gov', Art: GovArt },
  { kind: 'Institutions', title: 'Education', tag: 'Trust & reach', cls: 'edu', Art: EduArt },
  { kind: 'Brands', title: 'Food & Agro', tag: 'Story-led growth', cls: 'agro', Art: AgroArt },
]

export function SectorCards() {
  return (
    <div className="sectors">
      {SECTORS.map(({ kind, title, tag, cls, Art }) => (
        <article className={`sector sector--${cls}`} key={cls} data-cursor>
          <Art />
          <div className="sector__copy">
            <span className="sector__kind">{kind}</span>
            <h3 className="display sector__title">{title}</h3>
          </div>
          <span className="tag tag--white sector__tag">{tag}</span>
        </article>
      ))}
    </div>
  )
}

export function applySectorMotion(q) {
  gsap.from(q('.sector'), {
    y: 120, rotate: (i) => [-4, 3, -2][i], autoAlpha: 0, duration: 1.2, stagger: 0.12, ease: 'power3.out',
    scrollTrigger: { trigger: q('.sectors')[0], start: 'top 88%', once: true },
  })
  // hover tilt
  if (window.matchMedia('(pointer: fine)').matches) {
    q('.sector').forEach((card) => {
      const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5 })
      const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5 })
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect()
        ry(((e.clientX - r.left) / r.width - 0.5) * 10)
        rx(-((e.clientY - r.top) / r.height - 0.5) * 10)
      })
      card.addEventListener('pointerleave', () => { rx(0); ry(0) })
    })
  }
  gsap.to(q('.sector-art__orbit'), { strokeDashoffset: -200, duration: 6, repeat: -1, ease: 'none' })
  gsap.to(q('.sector-art__sun'), { y: -12, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut' })
}

export default function ChapterImpact() {
  const scope = useGsap((el) => {
    const q = gsap.utils.selector(el)
    gsap.from(q('.ch4__head .line-inner'), {
      yPercent: 115, stagger: 0.08, duration: 1.1, ease: 'power4.out',
      scrollTrigger: { trigger: el, start: 'top 60%', once: true },
    })
    gsap.from(q('.ch4__rule'), { scaleX: 0, transformOrigin: '0 50%', duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: q('.ch4__rule')[0], start: 'top 90%', once: true } })
    q('.stat__num[data-value]').forEach((n) => {
      const obj = { v: 0 }
      const end = +n.dataset.value
      gsap.to(obj, {
        v: end, duration: 2, ease: 'power2.out',
        onUpdate: () => { n.firstChild.textContent = Math.round(obj.v) },
        scrollTrigger: { trigger: n, start: 'top 92%', once: true },
      })
    })
    gsap.from(q('.stat'), { y: 40, autoAlpha: 0, stagger: 0.1, duration: 1, scrollTrigger: { trigger: q('.stats')[0], start: 'top 90%', once: true } })
    applySectorMotion(q)
  })

  return (
    <section className="ch4 on-dark stack-over stack-desktop-only" id="chapter-04" ref={scope} aria-label="Chapter 04, Impact">
      <div className="ch4__head">
        <Eyebrow label="Chapter 04" name="Impact" className="c-lime" />
        <Lines className="display h-lg ch4__title" lines={['Experience that turns', <>stories into <em className="c-lime">impact.</em></>]} />
      </div>
      <hr className="ch4__rule" />
      <dl className="stats">
        {STATS.map((s, i) => (
          <div className="stat" key={i}>
            <dt className="display stat__num" data-value={s.value}>
              {s.text ?? <>{'0'}</>}{s.suffix}
            </dt>
            <dd className="stat__label">{s.label[0]}<br />{s.label[1]}</dd>
          </div>
        ))}
      </dl>

      <SectorCards />

      <div className="next-chapter">
        <span className="eyebrow c-lime">Next chapter</span>
        <Magnetic strength={0.15}>
          <TLink to="/experience" className="next-chapter__link" type="vortex">
            <span className="display">Our <em>Experience</em></span>
            <span className="next-chapter__arrow"><Arrow size={28} /></span>
          </TLink>
        </Magnetic>
      </div>

      <span className="section-label">Ch. 04 — Impact</span>
    </section>
  )
}
