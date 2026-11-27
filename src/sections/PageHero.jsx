import { gsap, useGsap } from '../lib/gsap'
import { onRevealReady } from '../lib/reveal'
import { revealLines } from '../lib/anim'
import Lines from '../components/Lines'
import Eyebrow from '../components/Eyebrow'
import Tello from '../components/Tello'
import './PageHero.css'

/** Shared intro block for secondary pages. */
export default function PageHero({ eyebrow, name, lines, lead, pose = 'wave', tone = 'c-teal', dark = false, label, children }) {
  const scope = useGsap((el) => {
    const q = gsap.utils.selector(el)
    gsap.set(q('.line-inner'), { yPercent: 115 })
    gsap.set(q('.ph__fade'), { autoAlpha: 0, y: 30 })
    gsap.set(q('.ph__tello'), { autoAlpha: 0, y: 60, rotate: 8 })
    return onRevealReady(() => {
      revealLines(q('.line-inner'), { stagger: 0.1 })
      gsap.to(q('.ph__fade'), { autoAlpha: 1, y: 0, stagger: 0.1, duration: 1, delay: 0.35 })
      gsap.to(q('.ph__tello'), { autoAlpha: 1, y: 0, rotate: 0, duration: 1.4, delay: 0.5, ease: 'elastic.out(1, 0.6)' })
    })
  })
  return (
    <section className={`ph section ${dark ? 'on-dark' : ''}`} ref={scope}>
      <Eyebrow label={eyebrow} name={name} className={`${tone} ph__fade`} />
      <Lines as="h1" className="display h-xl ph__title" lines={lines} />
      {lead && <p className="lead ph__lead ph__fade">{lead}</p>}
      {children}
      {pose && <Tello pose={pose} className="ph__tello" />}
      {label && <span className="section-label">{label}</span>}
    </section>
  )
}
