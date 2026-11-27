import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

export default function Cursor() {
  const root = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const el = root.current
    const dot = el.querySelector('.cursor__dot')
    const ring = el.querySelector('.cursor__ring')
    gsap.set([dot, ring], { x: -100, y: -100 })
    const dx = gsap.quickTo(dot, 'x', { duration: 0.08 })
    const dy = gsap.quickTo(dot, 'y', { duration: 0.08 })
    const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' })
    const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' })
    const move = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
      const hover = e.target.closest?.('a, button, input, select, textarea, [data-cursor]')
      el.classList.toggle('is-hover', !!hover)
    }
    const leave = () => el.classList.add('is-hidden')
    const enter = () => el.classList.remove('is-hidden')
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    document.documentElement.addEventListener('pointerenter', enter)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      document.documentElement.removeEventListener('pointerenter', enter)
    }
  }, [])
  return (
    <div className="cursor" ref={root} aria-hidden="true">
      <div className="cursor__ring" />
      <div className="cursor__dot" />
    </div>
  )
}
