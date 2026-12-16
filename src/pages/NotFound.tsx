import { Button } from '../components/Button'
import { usePageMeta } from '../hooks/usePageMeta'
import { useLang } from '../i18n'

export function NotFound() {
  const { t, to } = useLang()
  const n = t.notFound
  usePageMeta(n.metaTitle, n.metaDescription)
  return (
    <section className="page-hero not-found">
      <div className="container">
        <p className="eyebrow">{n.eyebrow}</p>
        <h1 className="display">{n.title}</h1>
        <p className="lead">{n.lead}</p>
        <div className="btn-row">
          <Button to={to('/')} variant="primary" arrow>
            {n.home}
          </Button>
          <Button to={to('/contact')} variant="outline">
            {n.contact}
          </Button>
        </div>
      </div>
    </section>
  )
}
