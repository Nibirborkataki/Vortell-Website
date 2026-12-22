import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { scrollToTop, stopScroll, startScroll } from '../lib/smooth'
import { setRevealReady } from '../lib/reveal'
import { spiralPaths } from './spiral'
import './Transition.css'

/**
 * Three page transitions from the design system:
 *  01 Vortex Portal : a spiral in the logo colours draws from the click point,
 *                     swallows the page, a title card appears, then unwinds open.
 *  02 Story Page-turn: the page swings away on its left edge like a book page.
 *  03 Spark Flood   : a single element grows to fill the screen and becomes the next page.
 */

export const ROUTES = {
  '/': { title: 'Home', chapter: 'Prologue', transition: 'vortex', flood: '#0B0E2E' },
  '/about': { title: 'About', chapter: 'Our story', transition: 'spark', flood: '#86C530' },
  '/experience': { title: 'Our Experience', chapter: 'Chapter 05', transition: 'vortex', flood: '#F5F6F0' },
  '/services': { title: 'Services', chapter: 'Seven crafts', transition: 'vortex', flood: '#2DB38C' },
  '/gallery': { title: 'Gallery', chapter: 'The archive', transition: 'spark', flood: '#10A9E3' },
  '/contact': { title: 'Get in touch', chapter: 'Epilogue', transition: 'pageturn', flood: '#EBEDE4' },
}

const Ctx = createContext({ go: () => {} })
export const useTransition = () => useContext(Ctx)

const SPIRAL = spiralPaths()

export function TransitionProvider({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const busy = useRef(false)
  const vortex = useRef(null)
  const turn = useRef(null)
  const spark = useRef(null)
  const pathRef = useRef(location.pathname)
  useEffect(() => {
    pathRef.current = location.pathname
  }, [location.pathname])

  const finish = useCallback(() => {
    busy.current = false
    startScroll()
    setRevealReady(true)
  }, [])

  const swap = useCallback((to) => {
    navigate(to)
    scrollToTop()
  }, [navigate])

  const runVortex = useCallback((to, x, y) => {
    const root = vortex.current
    const spin = root.querySelector('.vt-spiral')
    const card = root.querySelector('.vt-card')
    const meta = ROUTES[to] || { title: '', chapter: '' }
    root.querySelector('.vt-card__eyebrow').textContent = meta.chapter
    root.querySelector('.vt-card__title').textContent = meta.title
    const w = window.innerWidth
    const h = window.innerHeight
    // spiral must cover the farthest corner from the click point
    const reach = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) * 2.15
    gsap.set(root, { autoAlpha: 1 })
    gsap.set(spin, { width: reach, height: reach, left: x - reach / 2, top: y - reach / 2, scale: 0, rotation: -200 })
    gsap.set(card, { autoAlpha: 0, scale: 0.85, y: 20 })

    const tl = gsap.timeline()
    tl.to(spin, { scale: 1, rotation: 160, duration: 1.05, ease: 'power3.in' })
      .to(card, { autoAlpha: 1, scale: 1, y: 0, duration: 0.55, ease: 'back.out(1.6)' }, '-=0.15')
      .add(() => swap(to))
      .to({}, { duration: 0.45 })
      .to(card, { autoAlpha: 0, scale: 0.92, duration: 0.35, ease: 'power2.in' })
      .to(spin, {
        scale: 0, rotation: 520, duration: 1.05, ease: 'power3.inOut',
        left: w / 2 - reach / 2, top: h / 2 - reach / 2,
      }, '-=0.1')
      .add(() => setRevealReady(true), '-=0.55')
      .set(root, { autoAlpha: 0 })
      .add(finish)
  }, [swap, finish])

  const runPageTurn = useCallback((to) => {
    const root = turn.current
    const page = document.getElementById('page')
    const sy = window.scrollY
    const sheet = root.querySelector('.vt-turn__sheet')
    const inner = document.createElement('div')
    inner.className = 'vt-turn__inner'
    inner.style.top = `${-sy}px`
    const clone = page.cloneNode(true)
    clone.removeAttribute('id')
    // canvases do not clone their pixels; copy them as images
    const srcCanvases = page.querySelectorAll('canvas')
    clone.querySelectorAll('canvas').forEach((c, i) => {
      try {
        const img = new Image()
        img.src = srcCanvases[i].toDataURL()
        img.style.cssText = c.style.cssText
        img.className = c.className
        c.replaceWith(img)
      } catch { /* ignore */ }
    })
    inner.appendChild(clone)
    const gloss = document.createElement('div')
    gloss.className = 'vt-turn__gloss'
    sheet.innerHTML = ''
    sheet.appendChild(inner)
    sheet.appendChild(gloss)
    gsap.set(root, { autoAlpha: 1 })
    gsap.set(sheet, { rotationY: 0, x: 0 })
    gsap.set(root.querySelector('.vt-turn__shade'), { opacity: 0 })
    gsap.set(gloss, { opacity: 0 })
    swap(to)
    setRevealReady(true)
    const tl = gsap.timeline({ delay: 0.05 })
    tl.to(sheet, { rotationY: 96, duration: 1.4, ease: 'power2.in' })
      .to(root.querySelector('.vt-turn__shade'), { opacity: 0.5, duration: 1.4, ease: 'power2.in' }, 0)
      .to(gloss, { opacity: 1, duration: 1.1, ease: 'power2.in' }, 0.1)
      .set(root, { autoAlpha: 0 })
      .add(() => { sheet.innerHTML = '' })
      .add(finish)
  }, [swap, finish])

  const runSpark = useCallback((to, x, y) => {
    const root = spark.current
    const dot = root.querySelector('.vt-spark__dot')
    const meta = ROUTES[to] || {}
    const w = window.innerWidth
    const h = window.innerHeight
    const r = Math.hypot(Math.max(x, w - x), Math.max(y, h - y))
    gsap.set(root, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)' })
    gsap.set(dot, { width: r * 2, height: r * 2, left: x - r, top: y - r, scale: 0, backgroundColor: meta.flood || '#86C530' })
    const tl = gsap.timeline()
    tl.fromTo(dot, { scale: 0 }, { scale: 0.035, duration: 0.3, ease: 'back.out(3)' })
      .to(dot, { scale: 1, duration: 0.75, ease: 'expo.in' })
      .add(() => swap(to))
      .to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'expo.inOut', delay: 0.12 })
      .add(() => setRevealReady(true), '-=0.5')
      .set(root, { autoAlpha: 0 })
      .add(finish)
  }, [swap, finish])

  const go = useCallback((to, opts = {}) => {
    const current = pathRef.current
    if (to === current) {
      scrollToTop()
      return
    }
    if (busy.current) return
    if (prefersReducedMotion()) {
      swap(to)
      setRevealReady(true)
      return
    }
    busy.current = true
    stopScroll()
    setRevealReady(false)
    const x = opts.x ?? window.innerWidth / 2
    const y = opts.y ?? window.innerHeight / 2
    const type = opts.type || ROUTES[to]?.transition || 'vortex'
    if (type === 'pageturn') runPageTurn(to)
    else if (type === 'spark') runSpark(to, x, y)
    else runVortex(to, x, y)
  }, [runVortex, runPageTurn, runSpark, swap])

  const value = useMemo(() => ({ go }), [go])

  return (
    <Ctx.Provider value={value}>
      {children}

      <div className="vt vt-vortex" ref={vortex} aria-hidden="true">
        <svg className="vt-spiral" viewBox="-1000 -1000 2000 2000" preserveAspectRatio="xMidYMid slice">
          <circle r="1000" fill="#2D2CAB" />
          {SPIRAL.arms.map((d, i) => (
            <path key={i} d={d} fill="none" strokeWidth={SPIRAL.band} stroke={['#86C530', '#10A9E3', '#2D2CAB'][i]} />
          ))}
        </svg>
        <div className="vt-card">
          <span className="vt-card__eyebrow" />
          <span className="vt-card__title" />
        </div>
      </div>

      <div className="vt vt-turn" ref={turn} aria-hidden="true">
        <div className="vt-turn__shade" />
        <div className="vt-turn__sheet" />
      </div>

      <div className="vt vt-spark" ref={spark} aria-hidden="true">
        <div className="vt-spark__dot" />
      </div>
    </Ctx.Provider>
  )
}

/** Link that plays a page transition. */
export function TLink({ to, type, onClick, children, ...rest }) {
  const { go } = useTransition()
  const handle = (e) => {
    onClick?.(e)
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    go(to, { type, x: e.clientX || undefined, y: e.clientY || undefined })
  }
  return (
    <Link to={to} onClick={handle} {...rest}>
      {children}
    </Link>
  )
}
