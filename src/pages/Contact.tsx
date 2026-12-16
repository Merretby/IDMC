import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { enquiryTypes, isEnquiryType, type EnquiryType } from '../data/divisions'
import { site } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { useLang, type Dict } from '../i18n'

interface FormValues {
  name: string
  email: string
  phone: string
  organization: string
  subject: string
  preferred: string
  message: string
}

type ErrorKey = keyof Dict['contact']['errors']
/** Errors hold dictionary keys (not text), so they re-render in the new language on FR/EN switch. */
type Errors = Partial<Record<keyof FormValues, ErrorKey>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+()\d\s.-]{6,20}$/

const empty: FormValues = { name: '', email: '', phone: '', organization: '', subject: '', preferred: 'email', message: '' }

function validate(v: FormValues): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'name'
  if (!v.email.trim()) e.email = 'emailRequired'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'emailInvalid'
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = 'phoneInvalid'
  if (v.preferred === 'phone' && !v.phone.trim()) e.phone = 'phoneRequired'
  if (v.subject.trim().length < 3) e.subject = 'subject'
  if (v.message.trim().length < 20) e.message = 'message'
  return e
}

const teamLabel: Record<EnquiryType, string> = {
  general: 'IDMC',
  supply: 'IDMC Supply',
  academy: 'IDMC Academy',
  solution: 'IDMC Solution',
}

const teamColors = { supply: '#61c6e5', academy: '#0f766e', solution: '#e07a5f' } as const

export function Contact() {
  const { t, to } = useLang()
  const c = t.contact
  usePageMeta(c.metaTitle, c.metaDescription)

  const [params, setParams] = useSearchParams()
  const paramType = params.get('type')
  const type: EnquiryType = isEnquiryType(paramType) ? paramType : 'general'

  const [values, setValues] = useState<FormValues>(() => ({ ...empty, subject: params.get('subject') ?? '' }))
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [submitted, setSubmitted] = useState<(FormValues & { type: EnquiryType }) | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  // Prefill the subject when arriving from a category / topic link.
  const paramSubject = params.get('subject')
  useEffect(() => {
    if (paramSubject) setValues((v) => ({ ...v, subject: paramSubject }))
  }, [paramSubject])

  useEffect(() => {
    if (status === 'done') resultRef.current?.focus()
  }, [status])

  const setType = (next: EnquiryType) => {
    const p = new URLSearchParams(params)
    if (next === 'general') p.delete('type')
    else p.set('type', next)
    setParams(p, { replace: true, preventScrollReset: true })
  }

  const update =
    (field: keyof FormValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const next = { ...values, [field]: e.target.value }
      setValues(next)
      if (touched[field]) setErrors(validate(next))
    }

  const blur = (field: keyof FormValues) => () => {
    setTouched((tt) => ({ ...tt, [field]: true }))
    setErrors(validate(values))
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, email: true, phone: true, subject: true, message: true })
    const first = Object.keys(errs)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setStatus('sending')
    // Frontend demonstration only: nothing is transmitted.
    window.setTimeout(() => {
      setSubmitted({ ...values, type })
      setStatus('done')
    }, 1100)
  }

  const reset = () => {
    setValues(empty)
    setErrors({})
    setTouched({})
    setSubmitted(null)
    setStatus('idle')
  }

  const fieldProps = (field: keyof FormValues) => ({
    id: `f-${field}`,
    name: field,
    value: values[field],
    onChange: update(field),
    onBlur: blur(field),
    'aria-invalid': touched[field] && errors[field] ? true : undefined,
    'aria-describedby': touched[field] && errors[field] ? `f-${field}-error` : undefined,
  })

  const err = (field: keyof FormValues) => {
    const key = touched[field] ? errors[field] : undefined
    return key ? (
      <p className="field__error" id={`f-${field}-error`}>
        <Icon name="alert" size={15} /> {c.errors[key]}
      </p>
    ) : null
  }

  const activeType = enquiryTypes.find((et) => et.id === type)!
  const req = <span aria-hidden="true"> *</span>

  return (
    <div data-division={type === 'general' ? undefined : type}>
      <section className="page-hero page-hero--compact" aria-labelledby="page-title">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{c.hero.eyebrow}</p>
            <h1 id="page-title" className="display">
              {c.hero.title}
            </h1>
            <p className="lead">{c.hero.lead}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight-top">
        <div className="container contact__grid">
          <aside className="contact__aside">
            <Reveal className="contact-card">
              <h2 className="h3">{c.direct.title}</h2>
              <ul className="contact-card__list">
                <li>
                  <a href={`mailto:${site.email}`}>
                    <span className="contact-card__icon">
                      <Icon name="mail" size={18} />
                    </span>
                    <span>
                      <small>{c.direct.email}</small>
                      {site.email}
                    </span>
                  </a>
                </li>
                {site.phones.map((p) => (
                  <li key={p.href}>
                    <a href={p.href}>
                      <span className="contact-card__icon">
                        <Icon name="phone" size={18} />
                      </span>
                      <span>
                        <small>{c.direct.phone}</small>
                        {p.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="contact-teams" delay={100}>
              <h2 className="h3">{c.teams.title}</h2>
              <dl>
                {(['supply', 'academy', 'solution'] as const).map((id) => (
                  <div key={id} style={{ '--accent': teamColors[id] } as React.CSSProperties}>
                    <dt>{t.enquiry[id].label}</dt>
                    <dd>{c.teams[id]}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </aside>

          <Reveal className="contact__form-wrap" delay={80}>
            {status === 'done' && submitted ? (
              <div className="form-success" ref={resultRef} tabIndex={-1} role="status" aria-live="polite">
                <span className="form-success__icon">
                  <Icon name="check" size={28} />
                </span>
                <h2 className="h2">{c.success.thanks(submitted.name.trim().split(' ')[0])}</h2>
                <p className="lead">{c.success.prepared(teamLabel[submitted.type])}</p>
                <div className="demo-note" role="note">
                  <strong>{c.success.demoTitle}</strong> {c.success.demoText(teamLabel[submitted.type])}
                </div>
                <dl className="form-success__summary">
                  <div>
                    <dt>{c.success.summary.type}</dt>
                    <dd>{t.enquiry[submitted.type].label}</dd>
                  </div>
                  <div>
                    <dt>{c.success.summary.email}</dt>
                    <dd>{submitted.email}</dd>
                  </div>
                  {submitted.organization && (
                    <div>
                      <dt>{c.success.summary.organization}</dt>
                      <dd>{submitted.organization}</dd>
                    </div>
                  )}
                  <div>
                    <dt>{c.success.summary.subject}</dt>
                    <dd>{submitted.subject}</dd>
                  </div>
                </dl>
                <div className="btn-row">
                  <Button onClick={reset} variant="primary">
                    {c.success.again}
                  </Button>
                  <Button to={to('/')} variant="outline" arrow>
                    {c.success.home}
                  </Button>
                </div>
              </div>
            ) : (
              <form ref={formRef} className="contact-form" onSubmit={onSubmit} noValidate aria-busy={status === 'sending'}>
                <fieldset className="type-picker">
                  <legend>{c.form.typeLegend}</legend>
                  <div className="type-picker__grid">
                    {enquiryTypes.map((et) => (
                      <label
                        key={et.id}
                        className={`type-option ${type === et.id ? 'is-active' : ''}`}
                        style={{ '--accent': et.color } as React.CSSProperties}
                      >
                        <input
                          type="radio"
                          name="type"
                          value={et.id}
                          checked={type === et.id}
                          onChange={() => setType(et.id)}
                        />
                        <span className="type-option__label">{t.enquiry[et.id].label}</span>
                        <span className="type-option__hint">{t.enquiry[et.id].hint}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="f-name">
                      {c.form.name}
                      {req}
                    </label>
                    <input type="text" autoComplete="name" required {...fieldProps('name')} />
                    {err('name')}
                  </div>
                  <div className="field">
                    <label htmlFor="f-email">
                      {c.form.email}
                      {req}
                    </label>
                    <input type="email" autoComplete="email" required {...fieldProps('email')} />
                    {err('email')}
                  </div>
                  <div className="field">
                    <label htmlFor="f-phone">{c.form.phone}</label>
                    <input type="tel" autoComplete="tel" {...fieldProps('phone')} />
                    {err('phone')}
                  </div>
                  <div className="field">
                    <label htmlFor="f-organization">{c.form.organization}</label>
                    <input type="text" autoComplete="organization" {...fieldProps('organization')} />
                  </div>
                  <div className="field field--wide">
                    <label htmlFor="f-subject">
                      {c.form.subject}
                      {req}
                    </label>
                    <input type="text" required {...fieldProps('subject')} />
                    {err('subject')}
                  </div>
                  <div className="field field--wide">
                    <label htmlFor="f-preferred">{c.form.preferred}</label>
                    <div className="select">
                      <select {...fieldProps('preferred')}>
                        <option value="email">{c.form.preferredOptions.email}</option>
                        <option value="phone">{c.form.preferredOptions.phone}</option>
                        <option value="either">{c.form.preferredOptions.either}</option>
                      </select>
                    </div>
                  </div>
                  <div className="field field--wide">
                    <label htmlFor="f-message">
                      {c.form.message}
                      {req}
                    </label>
                    <textarea rows={6} required {...fieldProps('message')} />
                    {err('message')}
                  </div>
                </div>

                <div className="contact-form__footer">
                  <p className="contact-form__note">
                    {c.form.required} {c.form.sendingTo} <strong>{teamLabel[type]}</strong>
                    <span className="type-dot" style={{ background: activeType.color }} aria-hidden="true" />
                  </p>
                  <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
                    {status === 'sending' ? (
                      <>
                        <span className="spinner" aria-hidden="true" />
                        <span>{c.form.sending}</span>
                      </>
                    ) : (
                      <>
                        <span>{c.form.submit}</span>
                        <Icon name="arrow-right" size={18} className="btn__icon" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  )
}
