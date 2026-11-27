import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGsap } from '../lib/gsap'
import PageHero from '../sections/PageHero'
import { GovArt, EduArt, AgroArt } from '../components/SectorArt'
import './Gallery.css'

// Placeholder stories: replace with real case studies and media.
const WORK = [
  { title: 'Export promotion campaign', sector: 'Government & Trade', type: 'Campaigns', art: GovArt, bg: 'indigo', size: 'tall' },
  { title: 'Admissions reel series', sector: 'Education', type: 'Reels', art: EduArt, bg: 'teal' },
  { title: 'Harvest season launch', sector: 'Food & Agro', type: 'Social media', art: AgroArt, bg: 'lime' },
  { title: 'Policy explainer videos', sector: 'Government', type: 'Reels', art: null, bg: 'ink', size: 'wide' },
  { title: 'Annual report design', sector: 'Institutions', type: 'Design', art: null, bg: 'cyan' },
  { title: 'Trade-fair live coverage', sector: 'Trade & export', type: 'Social media', art: GovArt, bg: 'teal', size: 'tall' },
  { title: 'Brand identity refresh', sector: 'Startups', type: 'Design', art: null, bg: 'grad' },
  { title: 'Founder story series', sector: 'Global brands', type: 'Campaigns', art: AgroArt, bg: 'indigo' },
  { title: 'Product reels', sector: 'Food & Agro', type: 'Reels', art: EduArt, bg: 'lime', size: 'wide' },
]
const FILTERS = ['All', 'Social media', 'Reels', 'Design', 'Campaigns']

function Pattern({ i }) {
  return (
    <svg className="tile__pattern" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {Array.from({ length: 7 }).map((_, k) => (
        <circle key={k} cx={300 - (i % 3) * 60} cy={150} r={30 + k * 34} fill="none" stroke="rgba(245,246,240,.18)" strokeWidth="2" strokeDasharray={k % 2 ? '4 10' : 'none'} />
      ))}
    </svg>
  )
}

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const grid = useRef(null)
  const first = useRef(true)

  const scope = useGsap((el) => {
    gsap.from(el.querySelectorAll('.tile'), {
      y: 90, autoAlpha: 0, stagger: 0.08, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: grid.current, start: 'top 88%', once: true },
    })
    gsap.from(el.querySelectorAll('.filters button'), { y: 20, autoAlpha: 0, stagger: 0.05, duration: 0.6, scrollTrigger: { trigger: el.querySelector('.filters'), start: 'top 92%', once: true } })
  })

  // animate the grid when the filter changes
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return }
    const tiles = grid.current.querySelectorAll('.tile')
    gsap.fromTo(tiles, { y: 40, autoAlpha: 0, scale: 0.96 }, { y: 0, autoAlpha: 1, scale: 1, stagger: 0.05, duration: 0.6, ease: 'power3.out' })
    ScrollTrigger.refresh()
  }, [filter])

  const shown = WORK.filter((w) => filter === 'All' || w.type === filter)

  return (
    <div ref={scope}>
      <PageHero
        eyebrow="Gallery"
        name="The archive"
        tone="c-cyan"
        lines={["Stories we've", <>helped <em className="c-cyan">tell.</em></>]}
        lead="A look at the campaigns, reels and designs behind our clients' next chapters."
        pose="point"
        label="Gallery"
      />
      <section className="section gallery">
        <div className="filters" role="toolbar" aria-label="Filter work">
          {FILTERS.map((f) => (
            <button key={f} className={`tag ${filter === f ? 'tag--dark' : ''}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div className="tiles" ref={grid}>
          {shown.map((w, i) => {
            const Art = w.art
            return (
              <article className={`tile tile--${w.bg} ${w.size ? `tile--${w.size}` : ''}`} key={w.title} data-cursor>
                {Art ? <Art /> : <Pattern i={i} />}
                <div className="tile__copy">
                  <span className="tile__kind">{w.sector} · {w.type}</span>
                  <h3 className="display tile__title">{w.title}</h3>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
