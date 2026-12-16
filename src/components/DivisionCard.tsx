import { Link } from 'react-router-dom'
import type { Division } from '../data/divisions'
import { useLang } from '../i18n'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

export function DivisionCard({ division, index }: { division: Division; index: number }) {
  const { t, to } = useLang()
  const copy = t.divisions[division.id]

  return (
    <Reveal
      as="article"
      className="division-card"
      data-division={division.id}
      delay={index * 110}
      aria-labelledby={`division-${division.id}-title`}
    >
      <div className="division-card__media">
        <img src={division.image} alt={copy.imageAlt} loading="lazy" />
        <span className="division-card__index">0{index + 1}</span>
      </div>
      <div className="division-card__body">
        <img className="division-card__logo" src={division.logoCompact} alt="" aria-hidden="true" loading="lazy" />
        <h3 id={`division-${division.id}-title`} className="visually-hidden">
          {division.fullName}
        </h3>
        <p className="division-card__text">{copy.description}</p>
        <ul className="marker-list">
          {copy.services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <Link to={to(division.path)} className="division-card__link">
          <span>{copy.cta}</span>
          <Icon name="arrow-right" size={18} />
        </Link>
      </div>
    </Reveal>
  )
}
