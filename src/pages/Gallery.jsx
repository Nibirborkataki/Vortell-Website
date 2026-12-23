import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGsap } from '../lib/gsap'
import PageHero from '../sections/PageHero'
import Lightbox from '../components/Lightbox'
import { GovArt, EduArt, AgroArt } from '../components/SectorArt'
import PHOTOS from '../data/gallery.json'
import './Gallery.css'

// Real photos come from src/data/gallery.json (written by `npm run gallery`).
const BASE = import.meta.env.BASE_URL
const PHOTO_ITEMS = PHOTOS.map((p) => ({
  ...p,
  full: p.type === 'video' && !p.poster ? null : `${BASE}gallery/full/${p.id}.webp`,
  thumb: p.type === 'video' && !p.poster ? null : `${BASE}gallery/thumb/${p.id}.webp`,
  src: p.type === 'video' ? `${BASE}gallery/video/${p.video}` : null,
}))
const HAS_PHOTOS = PHOTO_ITEMS.length > 0

// Placeholder stories, shown only until real photos are added.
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
const PLACEHOLDER_FILTERS = ['All', 'Social media', 'Reels', 'Design', 'Campaigns']

function Pattern({ i }) {
  return (
    <svg className="tile__pattern" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {Array.from({ length: 7 }).map((_, k) => (
        <circle key={k} cx={300 - (i % 3) * 60} cy={150} r={30 + k * 34} fill="none" stroke="rgba(245,246,240,.18)" strokeWidth="2" strokeDasharray={k % 2 ? '4 10' : 'none'} />
      ))}
    </svg>
  )
}

const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg>
)

function Photo({ p, i, onOpen }) {
  const video = useRef(null)
  const isVideo = p.type === 'video'
  // reels play while hovered (or while inked on touch screens)
  useEffect(() => {
    if (!isVideo) return
    const v = video.current
    const tile = v?.closest('.photo')
    if (!tile) return
    const play = () => { v.play().catch(() => {}) }
    const stop = () => { v.pause() }
    tile.addEventListener('pointerenter', play)
    tile.addEventListener('pointerleave', stop)
    const mo = new MutationObserver(() => (tile.classList.contains('is-inked') ? play() : stop()))
    mo.observe(tile, { attributes: true, attributeFilter: ['class'] })
    return () => {
      tile.removeEventListener('pointerenter', play)
      tile.removeEventListener('pointerleave', stop)
      mo.disconnect()
    }
  }, [isVideo])

  return (
    <button
      type="button"
      className="photo"
      style={{ aspectRatio: `${p.width} / ${p.height}` }}
      onClick={(e) => onOpen(i, e)}
      aria-label={`${isVideo ? 'Play' : 'Open'} ${p.title || `${isVideo ? 'reel' : 'photo'} ${i + 1}`}`}
      data-cursor
    >
      {isVideo ? (
        <>
          {p.thumb
            ? <img className="photo__img photo__img--bw" src={p.thumb} alt="" loading="lazy" decoding="async" width={p.width} height={p.height} />
            : <video className="photo__img photo__img--bw" src={`${p.src}#t=0.5`} muted playsInline preload="metadata" aria-hidden="true" />}
          <video
            ref={video}
            className="photo__img photo__img--ink"
            src={p.src}
            poster={p.thumb || undefined}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          />
          <span className="photo__badge"><PlayIcon /> Reel</span>
        </>
      ) : (
        <>
          <img className="photo__img photo__img--bw" src={p.thumb} alt="" loading="lazy" decoding="async" width={p.width} height={p.height} />
          <img className="photo__img photo__img--ink" src={p.thumb} alt={p.title || ''} loading="lazy" decoding="async" width={p.width} height={p.height} />
        </>
      )}
      {(p.title || p.category) && (
        <span className="photo__copy">
          {p.category && <span className="tile__kind">{p.category}</span>}
          {p.title && <span className="display photo__title">{p.title}</span>}
        </span>
      )}
      <span className="photo__zoom" aria-hidden="true">
        {isVideo ? <PlayIcon /> : <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" /><path d="M16 16l4 4M11 8v6M8 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>}
      </span>
    </button>
  )
}

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)
  const [origin, setOrigin] = useState(null)
  const grid = useRef(null)
  const first = useRef(true)

  const filters = useMemo(() => {
    if (!HAS_PHOTOS) return PLACEHOLDER_FILTERS
    const cats = [...new Set(PHOTO_ITEMS.map((p) => p.category).filter(Boolean))]
    return cats.length > 1 ? ['All', ...cats] : []
  }, [])
  const photos = useMemo(() => PHOTO_ITEMS.filter((p) => filter === 'All' || p.category === filter), [filter])

  const openPhoto = (i, e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
    setOpen(i)
  }

  // touch screens have no hover: ink the photo while it sits in the middle of the screen
  useEffect(() => {
    if (!HAS_PHOTOS || window.matchMedia('(hover: hover)').matches) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.target.classList.toggle('is-inked', en.isIntersecting)),
      { rootMargin: '-35% 0px -35% 0px' },
    )
    grid.current?.querySelectorAll('.photo').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [filter])

  const scope = useGsap((el) => {
    gsap.from(el.querySelectorAll('.tile, .photo'), {
      y: 90, autoAlpha: 0, stagger: 0.08, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: grid.current, start: 'top 88%', once: true },
    })
    const f = el.querySelector('.filters')
    if (f) gsap.from(f.querySelectorAll('button'), { y: 20, autoAlpha: 0, stagger: 0.05, duration: 0.6, scrollTrigger: { trigger: f, start: 'top 92%', once: true } })
  })

  // animate the grid when the filter changes
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return }
    const tiles = grid.current.querySelectorAll('.tile, .photo')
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
        lead="A look at the campaigns, shoots and moments behind our clients' next chapters. Hover to bring a story to colour."
        pose="point"
        label="Gallery"
      />
      <section className="section gallery">
        {filters.length > 0 && (
          <div className="filters" role="toolbar" aria-label="Filter work">
            {filters.map((f) => (
              <button key={f} className={`tag ${filter === f ? 'tag--dark' : ''}`} aria-pressed={filter === f} onClick={() => { setFilter(f); setOpen(null) }}>{f}</button>
            ))}
          </div>
        )}
        {HAS_PHOTOS ? (
          <>
            <div className="photos" ref={grid}>
              {photos.map((p, i) => <Photo key={p.id} p={p} i={i} onOpen={openPhoto} />)}
            </div>
            <Lightbox items={photos} index={open} origin={origin} onChange={setOpen} onClose={() => setOpen(null)} />
          </>
        ) : (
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
        )}
      </section>
    </div>
  )
}
