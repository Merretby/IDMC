import { CtaBand } from '../components/CtaBand'
import { DivisionCard } from '../components/DivisionCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { divisions } from '../data/divisions'
import { usePageMeta } from '../hooks/usePageMeta'
import { useLang } from '../i18n'

/* Copy is adapted from IDMC's official brochure (see src/i18n). No figures or history are added beyond it. */

export function About() {
  const { t } = useLang()
  const a = t.about
  usePageMeta(a.metaTitle, a.metaDescription)

  return (
    <>
      {/* Hero */}
      <section className="page-hero" aria-labelledby="page-title">
        <div className="container page-hero__grid">
          <div>
            <Reveal>
              <p className="eyebrow">{a.hero.eyebrow}</p>
              <h1 id="page-title" className="display">
                {a.hero.title}
              </h1>
            </Reveal>
            <Reveal delay={100}>
              <p className="lead">{a.hero.lead}</p>
            </Reveal>
          </div>
          <Reveal className="page-hero__media" delay={150}>
            <img src="/images/idmc-building.jpg" alt={a.hero.imageAlt} fetchPriority="high" />
          </Reveal>
        </div>
      </section>

      {/* Context */}
      <section className="section section--paper">
        <div className="container split">
          <SectionHeading eyebrow={a.context.eyebrow} title={a.context.title} />
          <Reveal className="prose" delay={100}>
            <p>{a.context.p1}</p>
            <p>{a.context.p2}</p>
            <ul className="challenge-list" aria-label={a.context.challengesAria}>
              {a.context.challenges.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow={a.vm.eyebrow} title={a.vm.title} />
          <div className="vm-grid">
            <Reveal as="article" className="vm-card">
              <span className="vm-card__label">{a.vm.visionLabel}</span>
              <h3 className="h3">{a.vm.visionTitle}</h3>
              <p>{a.vm.visionText}</p>
            </Reveal>
            <Reveal as="article" className="vm-card vm-card--navy" delay={100}>
              <span className="vm-card__label">{a.vm.missionLabel}</span>
              <h3 className="h3">{a.vm.missionTitle}</h3>
              <p>{a.vm.missionText}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section section--paper">
        <div className="container">
          <SectionHeading eyebrow={a.approach.eyebrow} title={a.approach.title} intro={<p>{a.approach.intro}</p>} />
          <ol className="principles">
            {a.approach.items.map((item, i) => (
              <Reveal as="li" key={i} delay={i * 80}>
                <span className="principles__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Divisions */}
      <section className="section divisions" aria-labelledby="about-divisions">
        <div className="container">
          <SectionHeading
            eyebrow={a.divisions.eyebrow}
            title={<span id="about-divisions">{a.divisions.title}</span>}
            intro={<p>{a.divisions.intro}</p>}
          />
          <div className="divisions__grid">
            {divisions.map((d, i) => (
              <DivisionCard key={d.id} division={d} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="section section--navy commitment">
        <div className="container commitment__grid">
          <SectionHeading eyebrow={a.commitment.eyebrow} title={a.commitment.title} intro={<p>{a.commitment.text}</p>} />
          <Reveal as="figure" className="quote" delay={120}>
            <blockquote>
              <p>{a.commitment.quote}</p>
            </blockquote>
            <figcaption>
              <strong>Youssef Ofkir</strong>
              <span>{a.commitment.role}</span>
            </figcaption>
          </Reveal>
        </div>
      </section>

      <CtaBand title={a.cta.title} text={a.cta.text} button={a.cta.button} to="/contact" />
    </>
  )
}
