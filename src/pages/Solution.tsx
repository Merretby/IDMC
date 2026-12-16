import { CtaBand } from '../components/CtaBand'
import { DivisionHero } from '../components/DivisionHero'
import { ProcessSteps } from '../components/ProcessSteps'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ServiceRows } from '../components/ServiceRows'
import { divisionById } from '../data/divisions'
import { usePageMeta } from '../hooks/usePageMeta'
import { useLang } from '../i18n'

const division = divisionById('solution')

const serviceImages = ['/images/solution-facility.jpg', '/images/solution-meeting.jpg', '/images/solution-ehealth.jpg']

export function Solution() {
  const { t } = useLang()
  const s = t.solution
  usePageMeta(s.metaTitle, s.metaDescription)

  const services = s.services.items.map((item, i) => ({ ...item, image: serviceImages[i] }))

  return (
    <div data-division="solution">
      <DivisionHero division={division} copy={s.hero} primaryPath="/contact?type=solution" secondaryTarget="services" />

      <section id="services" className="section">
        <div className="container">
          <SectionHeading eyebrow={s.services.eyebrow} title={s.services.title} intro={<p>{s.services.intro}</p>} />
          <ServiceRows services={services} />
        </div>
      </section>

      <section className="section section--accent" aria-labelledby="process-title">
        <div className="container">
          <SectionHeading
            eyebrow={s.method.eyebrow}
            title={<span id="process-title">{s.method.title}</span>}
            intro={<p>{s.method.intro}</p>}
          />
          <ProcessSteps steps={s.method.steps} label={s.method.aria} />
        </div>
      </section>

      <section className="section section--paper">
        <div className="container split split--center">
          <Reveal className="framed-media">
            <img src="/images/solution-mobile.jpg" alt={s.integrated.imageAlt} loading="lazy" />
          </Reveal>
          <SectionHeading eyebrow={s.integrated.eyebrow} title={s.integrated.title} intro={<p>{s.integrated.text}</p>} />
        </div>
      </section>

      <CtaBand
        tone="accent"
        icon={division.iconLight}
        title={s.cta.title}
        text={s.cta.text}
        button={s.cta.button}
        to="/contact?type=solution"
      />
    </div>
  )
}
