import PageHero from '../sections/PageHero'
import Magnetic from '../components/Magnetic'
import { TLink } from '../components/Transition'
import { Arrow } from '../components/Icons'

export default function NotFound() {
  return (
    <PageHero eyebrow="404" name="A missing chapter" lines={['This page got', <em className="c-teal" key="l">lost in the noise.</em>]} pose="sad" label="404">
      <div style={{ marginTop: 40 }}>
        <Magnetic><TLink to="/" className="btn">Back to the story <Arrow /></TLink></Magnetic>
      </div>
    </PageHero>
  )
}
