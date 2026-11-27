import { gsap, useGsap } from '../lib/gsap'
import { scrollReveals } from '../lib/anim'
import PageHero from '../sections/PageHero'
import VisionQuote from '../sections/VisionQuote'
import Tello from '../components/Tello'
import Lines from '../components/Lines'
import Magnetic from '../components/Magnetic'
import { TLink } from '../components/Transition'
import { Arrow } from '../components/Icons'
import './About.css'

const CAST = [
  { pose: 'wave', name: 'Hello', where: 'Hero · waves in' },
  { pose: 'sad', name: 'Lost in noise', where: 'Chapter 01' },
  { pose: 'idea', name: 'The idea', where: 'Ch. 02 · Story' },
  { pose: 'plane', name: 'On the move', where: 'Ch. 03 · Strategy' },
  { pose: 'write', name: 'Your turn', where: 'Epilogue · contact' },
]

const VALUES = [
  { k: 'Story', t: 'Every brand starts with a story worth telling', d: 'We find the human truth behind your work and give it a voice people remember.' },
  { k: 'Strategy', t: 'Creativity with consulting rigour', d: 'Research, positioning and a clear roadmap, so every post earns its place.' },
  { k: 'Impact', t: 'Growth you can predict and measure', d: 'AI-assisted workflows and honest reporting turn content into a growth engine.' },
]

export default function About() {
  const scope = useGsap((el) => {
    scrollReveals(el)
    const q = gsap.utils.selector(el)
    gsap.from(q('.about-cast__item'), {
      y: 80, autoAlpha: 0, stagger: 0.12, duration: 1.1, ease: 'back.out(1.4)',
      scrollTrigger: { trigger: q('.about-cast__row')[0], start: 'top 80%', once: true },
    })
  })
  return (
    <div ref={scope}>
      <PageHero
        eyebrow="About"
        name="Our story"
        lines={["We're storytellers", 'who think like', <em className="c-teal" key="s">strategists.</em>]}
        lead="Vortell is a content-first social media studio in Noida, India. We pair 40+ years of combined experience in brand strategy, research and export promotion with AI-powered speed."
        pose="wave"
        label="About · Prologue"
      />

      <section className="about-values section">
        <div className="about-values__grid" data-reveal-stagger>
          {VALUES.map((v, i) => (
            <article className="value" key={v.k}>
              <span className="value__n">0{i + 1}</span>
              <span className="eyebrow c-teal">{v.k}.</span>
              <h3 className="display value__title">{v.t}</h3>
              <p className="value__text">{v.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cast section on-dark">
        <p className="eyebrow c-lime" data-reveal>The cast</p>
        <Lines className="display h-md about-cast__title" data-reveal-lines lines={[<>Meet <em className="c-lime">Tello</em>, the Vortell storyteller.</>]} />
        <p className="lead" data-reveal>
          Tello walks every visitor from the noise to their next chapter. Built from simple shapes, animated with care.
        </p>
        <div className="about-cast__row">
          {CAST.map((c) => (
            <figure className="about-cast__item" key={c.name}>
              <Tello pose={c.pose} />
              <figcaption>
                <span className="display">{c.name}</span>
                <small>{c.where}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section about-vision">
        <VisionQuote />
        <div className="about-cta" data-reveal>
          <Magnetic><TLink to="/experience" className="btn btn--dark">See our experience <Arrow /></TLink></Magnetic>
          <Magnetic><TLink to="/contact" className="btn">Start your story <Arrow /></TLink></Magnetic>
        </div>
      </section>
    </div>
  )
}
