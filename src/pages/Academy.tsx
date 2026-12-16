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

const division = divisionById('academy')

export function Academy() {
  const { t, to } = useLang()
  const a = t.academy
  usePageMeta(a.metaTitle, a.metaDescription)

  return (
    <div data-division="academy">
      <DivisionHero division={division} copy={a.hero} primaryPath="/contact?type=academy" secondaryTarget="programmes" />

      <section id="programmes" className="section">
        <div className="container">
          <SectionHeading eyebrow={a.programmes.eyebrow} title={a.programmes.title} intro={<p>{a.programmes.intro}</p>} />
          <ServiceRows services={a.programmes.items} />
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="areas-title">
        <div className="container">
          <div className="split-head">
            <SectionHeading eyebrow={a.areas.eyebrow} title={<span id="areas-title">{a.areas.title}</span>} />
            <Reveal delay={100}>
              <p className="lead">{a.areas.lead}</p>
            </Reveal>
          </div>

          <div className="photo-trio">
            <Reveal className="photo-trio__item photo-trio__item--tall">
              <img src="/images/academy-conference.jpg" alt={a.areas.photos.conference} loading="lazy" />
            </Reveal>
            <Reveal className="photo-trio__item" delay={80}>
              <img src="/images/academy-clinical.jpg" alt={a.areas.photos.clinical} loading="lazy" />
            </Reveal>
            <Reveal className="photo-trio__item" delay={160}>
              <img src="/images/academy-learning.jpg" alt={a.areas.photos.learning} loading="lazy" />
            </Reveal>
          </div>

          <ul className="topic-list">
            {a.areas.items.map((area, i) => (
              <Reveal as="li" key={i} delay={i * 60}>
                <Link
                  to={to(`/contact?type=academy&subject=${encodeURIComponent(a.areas.subject(area.name))}`)}
                  className="topic"
                  aria-label={`${a.areas.ariaPrefix} ${area.name}`}
                >
                  <span className="topic__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="topic__name">{area.name}</span>
                  <span className="topic__text">{area.text}</span>
                  <Icon name="arrow-right" size={18} className="topic__arrow" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--accent" aria-labelledby="process-title">
        <div className="container">
          <SectionHeading
            eyebrow={a.process.eyebrow}
            title={<span id="process-title">{a.process.title}</span>}
            intro={<p>{a.process.intro}</p>}
          />
          <ProcessSteps steps={a.process.steps} label={a.process.aria} />
        </div>
      </section>

      <CtaBand
        tone="accent"
        icon={division.iconLight}
        title={a.cta.title}
        text={a.cta.text}
        button={a.cta.button}
        to="/contact?type=academy"
      />
    </div>
  )
}
