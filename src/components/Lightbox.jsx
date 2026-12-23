import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { gsap } from '../lib/gsap'
import { getLenis } from '../lib/smooth'
import './Lightbox.css'

const Chevron = ({ dir }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={dir === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/**
 * Full-screen image viewer.
 * items: [{ full, thumb, title, category, width, height }]
 * index: open item (null = closed); origin: {x, y} where the ink reveal starts
 */
export default function Lightbox({ items, index, origin, onChange, onClose }) {
  const root = useRef(null)
  const img = useRef(null)
  const dirRef = useRef(0)
  const closeBtn = useRef(null)
  const lastFocus = useRef(null)
  const open = index !== null && index !== undefined
  const item = open ? items[index] : null

  const go = useCallback((step) => {
    if (!open || items.length < 2) return
    dirRef.current = step
    onChange((index + step + items.length) % items.length)
  }, [open, index, items.length, onChange])

  const close = useCallback(() => {
    const el = root.current
    if (!el) return onClose()
    const x = origin?.x ?? window.innerWidth / 2
    const y = origin?.y ?? window.innerHeight / 2
    gsap.to(el, { clipPath: `circle(0% at ${x}px ${y}px)`, duration: 0.55, ease: 'power3.in', onComplete: onClose })
  }, [onClose, origin])

  // open animation: ink circle grows from the clicked photo
  useLayoutEffect(() => {
    if (!open) return
    const el = root.current
    const x = origin?.x ?? window.innerWidth / 2
    const y = origin?.y ?? window.innerHeight / 2
    lastFocus.current = document.activeElement
    getLenis()?.stop()
    document.body.style.overflow = 'hidden'
    gsap.fromTo(el, { clipPath: `circle(0% at ${x}px ${y}px)` }, { clipPath: `circle(150% at ${x}px ${y}px)`, duration: 0.8, ease: 'power3.inOut' })
    gsap.fromTo(el.querySelector('.lb__chrome'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, delay: 0.45 })
    closeBtn.current?.focus({ preventScroll: true })
    return () => {
      getLenis()?.start()
      document.body.style.overflow = ''
      lastFocus.current?.focus?.({ preventScroll: true })
    }
    // only on open/close, not on every image change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // image change: slide in from the direction of travel
  useLayoutEffect(() => {
    if (!open || !img.current) return
    const d = dirRef.current
    gsap.fromTo(img.current,
      { autoAlpha: 0, x: d * 80, scale: d ? 1 : 0.92 },
      { autoAlpha: 1, x: 0, scale: 1, duration: d ? 0.6 : 0.9, delay: d ? 0 : 0.25, ease: 'power3.out' })
    // preload neighbours
    ;[1, -1].forEach((s) => {
      const n = items[(index + s + items.length) % items.length]
      if (n.type !== 'video' && n.full) new Image().src = n.full
    })
  }, [open, index, items])

  // keyboard
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab') {
        // keep focus inside the viewer
        const f = [...root.current.querySelectorAll('button')]
        const i = f.indexOf(document.activeElement)
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus() }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, go, close])

  // swipe
  const touch = useRef(null)
  const onTouchStart = (e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }
  const onTouchEnd = (e) => {
    if (!touch.current) return
    const dx = e.changedTouches[0].clientX - touch.current.x
    const dy = e.changedTouches[0].clientY - touch.current.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close()
    touch.current = null
  }

  if (!open) return null

  return createPortal(
    <div
      className="lb"
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={item.title || `Photo ${index + 1} of ${items.length}`}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onClick={(e) => { if (e.target === e.currentTarget || e.target.classList.contains('lb__stage')) close() }}
    >
      <div className="lb__stage">
        {item.type === 'video' ? (
          <video
            key={item.src}
            ref={img}
            className="lb__img lb__video"
            src={item.src}
            poster={item.full || undefined}
            width={item.width}
            height={item.height}
            controls
            autoPlay
            playsInline
            loop
            aria-label={item.title || `Gallery reel ${index + 1}`}
          />
        ) : (
          <img
            key={item.full}
            ref={img}
            className="lb__img"
            src={item.full}
            alt={item.title || `Gallery photo ${index + 1}`}
            width={item.width}
            height={item.height}
            draggable="false"
          />
        )}
      </div>

      <div className="lb__chrome">
        <div className="lb__top">
          <span className="lb__count">
            <b>{String(index + 1).padStart(2, '0')}</b> / {String(items.length).padStart(2, '0')}
          </span>
          <button ref={closeBtn} className="lb__close" onClick={close} aria-label="Close viewer">
            <span /><span />
          </button>
        </div>

        {items.length > 1 && (
          <>
            <button className="lb__nav lb__nav--prev" onClick={() => go(-1)} aria-label="Previous photo"><Chevron dir="left" /></button>
            <button className="lb__nav lb__nav--next" onClick={() => go(1)} aria-label="Next photo"><Chevron dir="right" /></button>
          </>
        )}

        {(item.title || item.category) && (
          <p className="lb__caption">
            {item.category && <span className="lb__cat">{item.category}</span>}
            {item.title && <span className="display">{item.title}</span>}
          </p>
        )}
      </div>
    </div>,
    document.body,
  )
}
