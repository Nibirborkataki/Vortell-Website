import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)
gsap.defaults({ ease: 'power3.out' })
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger }

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Scoped GSAP effect: every tween / ScrollTrigger created inside `fn`
 * is reverted when the component unmounts or deps change.
 */
export function useGsap(fn, deps = []) {
  const scope = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => fn(scope.current), scope)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return scope
}
