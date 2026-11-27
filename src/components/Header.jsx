import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { getLenis } from '../lib/smooth'
import { TLink } from './Transition'
import Logo from './Logo'
import Magnetic from './Magnetic'
import { Arrow } from './Icons'
import './Header.css'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const bar = useRef(null)
  const menu = useRef(null)

  // scroll progress bar
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => gsap.set(bar.current, { scaleX: self.progress }),
    })
    return () => st.kill()
  }, [pathname])

  // mobile menu animation
  useEffect(() => {
    const el = menu.current
    if (!el) return
    const lenis = getLenis()
    if (open) {
      lenis?.stop()
      gsap.set(el, { visibility: 'visible' })
      gsap.fromTo(el, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 0.8, ease: 'power3.inOut' })
      gsap.fromTo(el.querySelectorAll('.mmenu__link'), { yPercent: 110 }, { yPercent: 0, stagger: 0.05, duration: 0.7, delay: 0.25 })
    } else {
      lenis?.start()
      gsap.to(el, { clipPath: 'circle(0% at 100% 0%)', duration: 0.5, ease: 'power3.in', onComplete: () => gsap.set(el, { visibility: 'hidden' }) })
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <div className="progress-bar" aria-hidden="true"><span ref={bar} /></div>
      <header className="site-header">
        <TLink to="/" className="ribbon" aria-label="Vortell home">
          <Logo />
        </TLink>

        <nav className="pill-nav" aria-label="Main">
          <ul className="pill-nav__links">
            {NAV.map((n) => (
              <li key={n.to}>
                <TLink to={n.to} className={`pill-nav__link ${pathname === n.to ? 'is-active' : ''}`} aria-current={pathname === n.to ? 'page' : undefined}>
                  {n.label}
                </TLink>
              </li>
            ))}
          </ul>
          <Magnetic strength={0.2}>
            <TLink to="/contact" className="btn btn--dark btn--sm pill-nav__cta">
              Start your story <Arrow />
            </TLink>
          </Magnetic>
          <button
            className={`burger ${open ? 'is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span />
          </button>
        </nav>
      </header>

      <div className="mmenu" id="mobile-menu" ref={menu} hidden={false} aria-hidden={!open}>
        <ul>
          {NAV.map((n, i) => (
            <li key={n.to} className="mmenu__item">
              <TLink to={n.to} className={`mmenu__link ${pathname === n.to ? 'is-active' : ''}`} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                <span className="mmenu__num">0{i + 1}</span>
                {n.label}
              </TLink>
            </li>
          ))}
        </ul>
        <div className="mmenu__foot">
          <a href="mailto:info@vortell.in" tabIndex={open ? 0 : -1}>info@vortell.in</a>
          <a href="tel:+917684021778" tabIndex={open ? 0 : -1}>+91 76840 21778</a>
        </div>
      </div>
    </>
  )
}
