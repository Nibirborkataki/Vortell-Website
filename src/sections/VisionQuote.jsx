import { gsap, useGsap } from '../lib/gsap'
import './VisionQuote.css'

const QUOTE = '"To lead the evolution of Bharat\'s digital landscape with creativity and purpose."'

export default function VisionQuote() {
  const scope = useGsap((el) => {
    const words = el.querySelectorAll('.vq__w')
    gsap.fromTo(words, { opacity: 0.12 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
    })
  })
  return (
    <figure className="vq" ref={scope}>
      <figcaption className="eyebrow c-teal">Our vision</figcaption>
      <blockquote className="display vq__quote">
        {QUOTE.split(' ').map((w, i) => <span className="vq__w" key={i}>{w} </span>)}
      </blockquote>
    </figure>
  )
}
