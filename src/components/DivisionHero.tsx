import type { Division } from '../data/divisions'
import { useLang } from '../i18n'
import { Button } from './Button'
import { Reveal } from './Reveal'

interface Props {
  division: Division
  /** Hero copy from the dictionary; titleB is underlined with the division colour. */
  copy: { titleA: string; titleB: string; text: string; primary: string; secondary: string }
  /** Language-neutral path of the primary button, e.g. "/contact?type=supply". */
  primaryPath: string
  secondaryTarget: string
}

export function DivisionHero({ division, copy, primaryPath, secondaryTarget }: Props) {
  const { t, to } = useLang()
  const scrollTo = () => document.getElementById(secondaryTarget)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="division-hero" aria-labelledby="page-title">
      <div className="container division-hero__grid">
        <div className="division-hero__copy">
          <Reveal>
            <img className="division-hero__logo" src={division.logoCompact} alt={`${division.fullName} logo`} width="300" height="94" />
          </Reveal>
          <Reveal delay={80}>
            <p className="eyebrow">{t.divisions[division.id].baseline}</p>
            <h1 id="page-title" className="display">
              {copy.titleA} <span className="accent-underline">{copy.titleB}</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="lead">{copy.text}</p>
            <div className="btn-row">
              <Button to={to(primaryPath)} variant="primary" arrow>
                {copy.primary}
              </Button>
              <Button onClick={scrollTo} variant="outline" arrow="down">
                {copy.secondary}
              </Button>
            </div>
          </Reveal>
        </div>
        <Reveal className="division-hero__media" delay={120}>
          <div className="division-hero__block" aria-hidden="true" />
          <img src={division.image} alt={t.divisions[division.id].imageAlt} fetchPriority="high" />
          <img className="division-hero__icon" src={division.iconLight} alt="" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  )
}
