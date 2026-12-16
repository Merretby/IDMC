import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { CtaBand } from '../components/CtaBand'
import { DivisionCard } from '../components/DivisionCard'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { divisionById, divisions } from '../data/divisions'
import { usePageMeta } from '../hooks/usePageMeta'
import { useLang } from '../i18n'

const flow = (['solution', 'supply', 'academy'] as const).map((id) => divisionById(id))

export function Home() {
  const { t, to } = useLang()
  const h = t.home
  usePageMeta(null, h.metaDescription)

  const scrollToDivisions = () => document.getElementById('divisions')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      {/* Hero */}
      <section className="home-hero" aria-labelledby="home-title">
        <div className="container home-hero__grid">
          <div className="home-hero__copy">
            <Reveal>
              <p className="eyebrow eyebrow--light">{h.hero.eyebrow}</p>
              <h1 id="home-title" className="display home-hero__title">
                {h.hero.title1}
                <br />
                <span>{h.hero.title2}</span>
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="lead home-hero__lead">{h.hero.lead}</p>
              <div className="btn-row">
                <Button to={to('/about')} variant="light" arrow>
                  {h.hero.discover}
                </Button>
                <Button onClick={scrollToDivisions} variant="outline-light" arrow="down">
                  {h.hero.explore}
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal className="home-hero__media" delay={160}>
            <img src="/images/home-hero.jpg" alt={h.hero.imageAlt} fetchPriority="high" />
            <div className="home-hero__mark" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
          </Reveal>
        </div>

        <div className="container">
          <ul className="hero-index">
            {divisions.map((d, i) => (
              <li key={d.id}>
                <Link to={to(d.path)} className="hero-index__link" style={{ '--accent': d.color } as React.CSSProperties}>
                  <span className="hero-index__num">0{i + 1}</span>
                  <span className="hero-index__name">{d.fullName}</span>
                  <span className="hero-index__text">{t.divisions[d.id].short}</span>
                  <Icon name="arrow-right" size={18} className="hero-index__arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Introduction */}
      <section className="section intro">
        <div className="container intro__grid">
          <SectionHeading eyebrow={h.intro.eyebrow} title={h.intro.title} />
          <Reveal className="intro__body" delay={100}>
            <p className="lead">{h.intro.text}</p>
            <ul className="expertise-list">
              {divisions.map((d) => (
                <li key={d.id} style={{ '--accent': d.color } as React.CSSProperties}>
                  <span className="expertise-list__label">{d.name}</span>
                  {h.intro.expertise[d.id]}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Divisions */}
      <section id="divisions" className="section section--paper divisions" aria-labelledby="divisions-title">
        <div className="container">
          <div className="divisions__head">
            <SectionHeading eyebrow={h.divisions.eyebrow} title={<span id="divisions-title">{h.divisions.title}</span>} />
            <Reveal delay={100}>
              <p className="lead">{h.divisions.lead}</p>
            </Reveal>
          </div>
          <div className="divisions__grid">
            {divisions.map((d, i) => (
              <DivisionCard key={d.id} division={d} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Integrated approach */}
      <section className="section section--navy approach" aria-labelledby="approach-title">
        <div className="container approach__grid">
          <div className="approach__copy">
            <SectionHeading
              eyebrow={h.approach.eyebrow}
              title={<span id="approach-title">{h.approach.title}</span>}
              intro={<p>{h.approach.text}</p>}
            />
            <Reveal delay={120}>
              <Button to={to('/contact')} variant="light" arrow>
                {h.approach.button}
              </Button>
            </Reveal>
          </div>

          <ol className="flow" aria-label={h.approach.aria}>
            <Reveal as="li" className="flow__start">
              <span className="flow__kicker">{h.approach.startKicker}</span>
              <span className="flow__title">{h.approach.startTitle}</span>
            </Reveal>
            {flow.map((d, i) => (
              <Reveal as="li" key={d.id} className="flow__step" delay={(i + 1) * 120} style={{ '--accent': d.color }}>
                <Link to={to(d.path)} className="flow__link">
                  <img src={d.iconLight} alt="" aria-hidden="true" className="flow__icon" />
                  <span className="flow__body">
                    <span className="flow__kicker">
                      {String(i + 1).padStart(2, '0')} · {t.divisions[d.id].role}
                    </span>
                    <span className="flow__title">{d.name.toUpperCase()}</span>
                    <span className="flow__text">{t.divisions[d.id].roleText}</span>
                  </span>
                  <Icon name="arrow-right" size={18} className="flow__arrow" />
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Why IDMC */}
      <section className="section why" aria-labelledby="why-title">
        <div className="container why__grid">
          <div className="why__aside">
            <SectionHeading eyebrow={h.why.eyebrow} title={<span id="why-title">{h.why.title}</span>} />
            <Reveal className="why__media" delay={120}>
              <img src="/images/care-hands.jpg" alt={h.why.imageAlt} loading="lazy" />
            </Reveal>
          </div>
          <ol className="numbered-list">
            {h.why.items.map((r, i) => (
              <Reveal as="li" key={i} delay={i * 60}>
                <span className="numbered-list__num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="h3">{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <CtaBand title={h.cta.title} text={h.cta.text} button={h.cta.button} to="/contact" />
    </>
  )
}
