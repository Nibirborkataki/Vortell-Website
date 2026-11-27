import Hero from '../sections/Hero'
import ChapterNoise from '../sections/ChapterNoise'
import ChapterServices from '../sections/ChapterServices'
import ChapterStrategy from '../sections/ChapterStrategy'
import ChapterImpact from '../sections/ChapterImpact'

export default function Home() {
  return (
    <>
      <Hero />
      <ChapterNoise />
      <ChapterServices />
      <div className="stack-over stack-desktop-only" style={{ position: 'relative', zIndex: 4 }}>
        <ChapterStrategy stackNext />
      </div>
      <ChapterImpact />
    </>
  )
}
