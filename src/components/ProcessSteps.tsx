import { Reveal } from './Reveal'

export interface Step {
  title: string
  text: string
}

export function ProcessSteps({ steps, label }: { steps: Step[]; label: string }) {
  return (
    <ol className="process" aria-label={label}>
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} className="process__step" delay={i * 80}>
          <span className="process__num" aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="process__title">{s.title}</h3>
          <p className="process__text">{s.text}</p>
        </Reveal>
      ))}
    </ol>
  )
}
