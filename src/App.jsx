import { useEffect, useLayoutEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ScrollTrigger } from './lib/gsap'
import { scrollToTop } from './lib/smooth'
import { syncViewportVar } from './lib/anim'
import { setRevealReady } from './lib/reveal'
import { TransitionProvider, ROUTES } from './components/Transition'
import Header from './components/Header'
import Cursor from './components/Cursor'
import Preloader from './components/Preloader'
import EndCard from './sections/EndCard'
import Home from './pages/Home'
import About from './pages/About'
import Experience from './pages/Experience'
import Services from './pages/Services'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

syncViewportVar()

export default function App() {
  const location = useLocation()

  // new page mounted: reset scroll + recalc every ScrollTrigger
  useLayoutEffect(() => {
    scrollToTop()
    const meta = ROUTES[location.pathname]
    document.title = meta && location.pathname !== '/' ? `${meta.title} | Vortell` : 'Vortell | Story. Strategy. Impact.'
    ScrollTrigger.refresh()
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [location.pathname])

  // browser back/forward: no transition, just make sure intros play
  useEffect(() => {
    const onPop = () => setRevealReady(true)
    window.addEventListener('popstate', onPop)
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('load', onLoad)
    }
  }, [])

  return (
    <TransitionProvider>
      <Preloader />
      <Cursor />
      <Header />
      <main id="page">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <EndCard key={location.pathname} />
      </main>
    </TransitionProvider>
  )
}
