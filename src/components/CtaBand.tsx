import { useLang } from '../i18n'
import { Button } from './Button'
import { Reveal } from './Reveal'

interface Props {
  title: string
  text: string
  button: string
  /** Language-neutral path, e.g. "/contact?type=supply". */
  to: string
  /** Icon box colour: brand navy, or the current division accent. */
  tone?: 'brand' | 'accent'
  icon?: string
}

export function CtaBand({ title, text, button, to: path, tone = 'brand', icon = '/brand/idmc-mark-light.svg' }: Props) {
  const { to } = useLang()
  return (
    <section className={`cta-band cta-band--${tone}`}>
      <div className="container">
        <Reveal className="cta-band__inner">
          <div className="cta-band__box" aria-hidden="true">
            <img src={icon} alt="" loading="lazy" />
          </div>
          <div className="cta-band__copy">
            <h2 className="h2">{title}</h2>
            <p>{text}</p>
          </div>
          <Button to={to(path)} variant="primary" arrow className="cta-band__btn">
            {button}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
