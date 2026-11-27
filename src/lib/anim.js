import { gsap, ScrollTrigger } from './gsap'

/** keep --vh in sync with ScrollTrigger's idea of the viewport (used for stacked chapters) */
export function syncViewportVar() {
  const set = () => document.documentElement.style.setProperty('--vh', `${window.innerHeight}px`)
  set()
  ScrollTrigger.addEventListener('refreshInit', set)
}

/** reveal .line-inner children of `el` (masked line slide-up) */
export function revealLines(targets, opts = {}) {
  return gsap.fromTo(
    targets,
    { yPercent: 115, rotate: 2 },
    { yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.09, ease: 'power4.out', ...opts },
  )
}

/**
 * Generic scroll reveals inside a scope:
 *  [data-reveal]       fade + rise
 *  [data-reveal-lines] masked line reveal of its .line-inner children
 *  [data-reveal-stagger] stagger its direct children
 */
export function scrollReveals(scope) {
  const q = gsap.utils.selector(scope)
  q('[data-reveal]').forEach((el) => {
    gsap.fromTo(el, { y: 50, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out',
      delay: parseFloat(el.dataset.delay || 0),
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    })
  })
  q('[data-reveal-lines]').forEach((el) => {
    revealLines(el.querySelectorAll('.line-inner'), {
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    })
  })
  q('[data-reveal-stagger]').forEach((el) => {
    gsap.fromTo(el.children, { y: 60, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 1, stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    })
  })
}
