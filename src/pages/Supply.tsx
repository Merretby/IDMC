import { Link } from 'react-router-dom'
import { CtaBand } from '../components/CtaBand'
import { DivisionHero } from '../components/DivisionHero'
import { Icon } from '../components/Icon'
import { ProcessSteps } from '../components/ProcessSteps'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ServiceRows } from '../components/ServiceRows'
import { divisionById } from '../data/divisions'
import { usePageMeta } from '../hooks/usePageMeta'
import { useLang } from '../i18n'

const division = divisionById('supply')

const categoryImages = [
  '/images/cat-dental.jpg',
  '/images/cat-medical.jpg',
  '/images/cat-imaging.jpg',
  '/images/cat-instruments.jpg',
  '/images/cat-sterilization.jpg',
  '/images/cat-clinical.jpg',
]

export function Supply() {
  const { t, to } = useLang()
  const s = t.supply
  usePageMeta(s.metaTitle, s.metaDescription)

  return (
    <div data-division="supply">
      <DivisionHero division={division} copy={s.hero} primaryPath="/contact?type=supply" secondaryTarget="services" />

      <section id="services" className="section">
        <div className="container">
          <SectionHeading eyebrow={s.services.eyebrow} title={s.services.title} intro={<p>{s.services.intro}</p>} />
          <ServiceRows services={s.services.items} />
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="categories-title">
        <div className="container">
          <div className="split-head">
            <SectionHeading eyebrow={s.categories.eyebrow} title={<span id="categories-title">{s.categories.title}</span>} />
            <Reveal delay={100}>
              <p className="lead">{s.categories.lead}</p>
            </Reveal>
          </div>
          <ul className="category-grid">
            {s.categories.items.map((c, i) => (
              <Reveal as="li" key={i} delay={(i % 3) * 80}>
                <Link
                  to={to(`/contact?type=supply&subject=${encodeURIComponent(s.categories.subject(c.name))}`)}
                  className="category-card"
                  aria-label={`${s.categories.ariaPrefix} ${c.name}`}
                >
                  <div className="category-card__media">
                    <img src={categoryImages[i]} alt={c.alt} loading="lazy" />
                  </div>
                  <div className="category-card__body">
                    <span className="category-card__num">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="category-card__title">{c.name}</h3>
                    <span className="category-card__cta">
                      {t.common.enquire} <Icon name="arrow-right" size={16} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--accent" aria-labelledby="process-title">
        <div className="container">
          <SectionHeading
            eyebrow={s.process.eyebrow}
            title={<span id="process-title">{s.process.title}</span>}
            intro={<p>{s.process.intro}</p>}
          />
          <ProcessSteps steps={s.process.steps} label={s.process.aria} />
        </div>
      </section>

      <CtaBand
        tone="accent"
        icon={division.iconLight}
        title={s.cta.title}
        text={s.cta.text}
        button={s.cta.button}
        to="/contact?type=supply"
      />
    </div>
  )
}
