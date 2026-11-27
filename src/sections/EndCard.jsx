import { gsap, useGsap } from '../lib/gsap'
import Galaxy from '../components/Galaxy'
import { VMark, Wordmark, Tagline } from '../components/Logo'
import './EndCard.css'

const YEAR = new Date().getFullYear()

export default function EndCard() {
  const scope = useGsap((el) => {
    const q = gsap.utils.selector(el)
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 65%', once: true } })
      .from(q('.end__v'), { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'power3.inOut' })
      .from(q('.end__word'), { clipPath: 'inset(0 100% 0 0)', duration: 0.9, ease: 'power3.inOut' }, '-=0.4')
      .from(q('.end__tag, .end__line, .end__site, .end__contact'), { autoAlpha: 0, y: 24, stagger: 0.12, duration: 0.8 }, '-=0.3')
  })

  return (
    <footer className="end" ref={scope}>
      <Galaxy variant="light" center={[0.5, 0.46]} className="end__galaxy" />
      <div className="end__content">
        <VMark className="end__v" />
        <Wordmark className="end__word" />
        <Tagline className="end__tag" />
        <p className="display end__line">Let&apos;s tell <em className="c-teal">your</em> story.</p>
        <a className="end__site" href="https://vortell.in" target="_blank" rel="noreferrer">vortell.in</a>
      </div>
      <p className="end__contact">
        <a href="mailto:info@vortell.in">info@vortell.in</a>
        <span aria-hidden="true">·</span>
        <a href="tel:+917684021778">+91 76840 21778</a>
        <span aria-hidden="true">·</span>
        <span>Noida, India</span>
        <span aria-hidden="true">·</span>
        <span>© {YEAR} Vortell</span>
      </p>
    </footer>
  )
}
