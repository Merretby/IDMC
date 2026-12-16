import { Reveal } from './Reveal'

export interface Service {
  title: string
  text: string
  points?: string[]
  image?: string
  imageAlt?: string
}

/** Editorial list of a division's main services: number, title, description, optional detail points. */
export function ServiceRows({ services }: { services: Service[] }) {
  return (
    <div className="service-rows">
      {services.map((s, i) => (
        <Reveal as="article" key={s.title} className={`service-row ${s.image ? 'service-row--media' : ''}`}>
          <span className="service-row__num" aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="service-row__head">
            <h3 className="h3">{s.title}</h3>
          </div>
          <div className="service-row__body">
            <p>{s.text}</p>
            {s.points && (
              <ul className="marker-list">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </div>
          {s.image && (
            <div className="service-row__media">
              <img src={s.image} alt={s.imageAlt ?? ''} loading="lazy" />
            </div>
          )}
        </Reveal>
      ))}
    </div>
  )
}
