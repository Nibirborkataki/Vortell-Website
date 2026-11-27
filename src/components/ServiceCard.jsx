import ServiceIcon from './ServiceIcon'
import { ArrowUpRight } from './Icons'
import { TLink } from './Transition'

export default function ServiceCard({ s, i, total = 6, style }) {
  return (
    <article className="svc-card" style={style}>
      <div className="svc-card__top">
        <span className="svc-card__num">{String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        <TLink to="/services" className="svc-card__go" aria-label={`More about ${s.title.join(' ')}`}><ArrowUpRight /></TLink>
      </div>
      <ServiceIcon name={s.icon} />
      <h3 className="display svc-card__title">{s.title[0]}<br />{s.title[1]}</h3>
      <p className="svc-card__text">{s.text}</p>
      <ul className="svc-card__tags">
        {s.tags.map((t) => <li key={t} className={`tag ${t === 'Mission-critical' ? 'tag--dark' : ''}`}>{t}</li>)}
      </ul>
    </article>
  )
}
