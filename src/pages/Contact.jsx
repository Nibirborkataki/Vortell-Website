import { useMemo, useRef, useState } from 'react'
import { gsap, useGsap } from '../lib/gsap'
import { onRevealReady } from '../lib/reveal'
import { revealLines } from '../lib/anim'
import Lines from '../components/Lines'
import Eyebrow from '../components/Eyebrow'
import Tello from '../components/Tello'
import Magnetic from '../components/Magnetic'
import { Arrow } from '../components/Icons'
import './Contact.css'

const NEEDS = [
  'social media & content',
  'a brand story & narrative',
  'creative design',
  'video & reels',
  'strategy & research',
  'export promotion',
  'something else',
]

const width = (value, placeholder) => `${Math.max((value || placeholder).length, 4) * 0.5 + 0.8}em`

function Blank({ label, value, placeholder, onChange, type = 'text', ...rest }) {
  return (
    <label className="blank">
      <span className="sr-only">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: width(value, placeholder) }}
        {...rest}
      />
    </label>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', company: '', need: NEEDS[0], email: '' })
  const [status, setStatus] = useState('idle') // idle | error | sent
  const card = useRef(null)
  const set = (k) => (v) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (status === 'error') setStatus('idle')
  }

  const scope = useGsap((el) => {
    const q = gsap.utils.selector(el)
    gsap.set(q('.ct__title .line-inner'), { yPercent: 115 })
    gsap.set(q('.ct__fade'), { autoAlpha: 0, y: 30 })
    gsap.set(q('.ct__letter'), { autoAlpha: 0, rotate: -14, y: 80 })
    gsap.set(q('.ct__tello'), { autoAlpha: 0, x: 80 })
    const off = onRevealReady(() => {
      revealLines(q('.ct__title .line-inner'), { stagger: 0.1 })
      gsap.to(q('.ct__fade'), { autoAlpha: 1, y: 0, stagger: 0.1, duration: 1, delay: 0.35 })
      gsap.to(q('.ct__letter'), { autoAlpha: 1, rotate: -4, y: 0, duration: 1.3, delay: 0.3, ease: 'power3.out' })
      gsap.to(q('.ct__tello'), { autoAlpha: 1, x: 0, duration: 1.3, delay: 0.6, ease: 'elastic.out(1, 0.6)' })
    })
    return off
  })

  const mailto = useMemo(() => {
    const body = `Hi, I'm ${form.name} from ${form.company}.\nWe'd love help with ${form.need}.\nYou can reach me at ${form.email}.`
    return `mailto:info@vortell.in?subject=${encodeURIComponent(`New story from ${form.company || form.name}`)}&body=${encodeURIComponent(body)}`
  }, [form])

  const submit = (e) => {
    e.preventDefault()
    const ok = form.name.trim() && form.company.trim() && /^\S+@\S+\.\S+$/.test(form.email)
    if (!ok) {
      setStatus('error')
      gsap.fromTo('.ct__sentence', { x: -10 }, { x: 0, duration: 0.6, ease: 'elastic.out(1.2, 0.3)' })
      return
    }
    // TODO: connect to the real form endpoint (CRM / email service)
    gsap.timeline()
      .to(card.current, { x: '60vw', y: '-40vh', rotate: 24, scale: 0.4, autoAlpha: 0, duration: 1.1, ease: 'power3.in' })
      .add(() => setStatus('sent'))
  }

  const lines = [
    form.name && `I'm ${form.name}${form.company ? ` from ${form.company}` : ''}.`,
    form.need && `We'd love help with ${form.need}.`,
    form.email && `Reach me at ${form.email}`,
  ]

  return (
    <div className="ct" ref={scope}>
      <section className="ct__hero section">
        <div className="ct__text">
          <Eyebrow label="Epilogue" name="Get in touch" className="c-teal ct__fade" />
          <Lines as="h1" className="display h-lg ct__title" lines={["Let's create something", <><em className="c-indigo">exceptional</em> together.</>]} />

          {status !== 'sent' ? (
            <form className="ct__form ct__fade" onSubmit={submit} noValidate>
              <p className="ct__sentence display">
                Hi, I&apos;m <Blank label="Your name" placeholder="Aarav Mehta" value={form.name} onChange={set('name')} autoComplete="name" required />{' '}
                from <Blank label="Company" placeholder="Krishi Foods" value={form.company} onChange={set('company')} autoComplete="organization" required />.{' '}
                <br className="ct__br" />We&apos;d love help with{' '}
                <label className="blank blank--select">
                  <span className="sr-only">What do you need help with?</span>
                  <select value={form.need} onChange={(e) => set('need')(e.target.value)} style={{ width: width(form.need, '') }}>
                    {NEEDS.map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>{' '}
                <br className="ct__br" />and you can reach me at{' '}
                <Blank label="Email" type="email" placeholder="aarav@krishi.in" value={form.email} onChange={set('email')} autoComplete="email" inputMode="email" required />.
              </p>
              <p className="ct__error" role="alert">{status === 'error' ? 'Please fill in your name, company and a valid email.' : ''}</p>
              <Magnetic>
                <button type="submit" className="btn btn--dark ct__send">Send my story <Arrow /></button>
              </Magnetic>
            </form>
          ) : (
            <div className="ct__sent" role="status">
              <p className="display ct__sent-title">Your story is on its way, <em className="c-teal">{form.name.split(' ')[0]}</em>.</p>
              <p className="lead">We&apos;ll write back within one working day. Prefer your own inbox?</p>
              <a className="btn btn--ghost" href={mailto}>Open it in your email app <Arrow /></a>
            </div>
          )}
        </div>

        <div className="ct__art" aria-hidden="true">
          <div className="ct__letter" ref={card}>
            <span className="ct__letter-hi">Dear Vortell,</span>
            {lines.map((l, i) => (l ? <span className="ct__letter-line is-text" key={i}>{l}</span> : <span className="ct__letter-line" key={i} />))}
            <span className="ct__letter-line ct__letter-line--short" />
          </div>
          <Tello pose={status === 'sent' ? 'wave' : 'write'} className="ct__tello" />
        </div>

        <dl className="ct__info ct__fade">
          <div><dt>Write to us</dt><dd><a href="mailto:info@vortell.in">info@vortell.in</a></dd></div>
          <div><dt>Call</dt><dd><a href="tel:+917684021778">+91 76840 21778</a></dd></div>
          <div><dt>Studio</dt><dd>D-9, Sector 3, Noida, UP</dd></div>
          <div><dt>Follow</dt><dd><a href="https://www.instagram.com/vortellofficial" target="_blank" rel="noreferrer">@vortellofficial</a></dd></div>
        </dl>
        <span className="section-label">Epilogue</span>
      </section>
    </div>
  )
}
