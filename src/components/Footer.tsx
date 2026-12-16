import { Link } from 'react-router-dom'
import { divisions } from '../data/divisions'
import { site } from '../data/site'
import { useLang } from '../i18n'
import { Icon } from './Icon'

export function Footer() {
  const { t, to } = useLang()
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link to={to('/')} aria-label={t.nav.homeAria}>
              <img src="/brand/idmc-logo-light.svg" alt="IDMC — International Dental & Medical Concept" width="300" height="94" loading="lazy" />
            </Link>
            <p>{t.footer.description}</p>
          </div>

          <nav className="site-footer__col" aria-label={t.footer.footerNav}>
            <h2 className="site-footer__title">{t.footer.navigate}</h2>
            <ul>
              <li><Link to={to('/')}>{t.footer.home}</Link></li>
              <li><Link to={to('/about')}>{t.footer.about}</Link></li>
              <li><Link to={to('/contact')}>{t.footer.contactLink}</Link></li>
            </ul>
          </nav>

          <nav className="site-footer__col" aria-label={t.footer.divisions}>
            <h2 className="site-footer__title">{t.footer.divisions}</h2>
            <ul>
              {divisions.map((d) => (
                <li key={d.id}>
                  <Link to={to(d.path)} className="site-footer__division" style={{ '--dot': d.color } as React.CSSProperties}>
                    {d.fullName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col">
            <h2 className="site-footer__title">{t.footer.contact}</h2>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>
                  <Icon name="mail" size={16} /> {site.email}
                </a>
              </li>
              {site.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href}>
                    <Icon name="phone" size={16} /> {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>{t.footer.rights(new Date().getFullYear())}</p>
          <p className="site-footer__tagline" lang="en">
            {site.tagline}
          </p>
          <button type="button" className="site-footer__top-btn" onClick={toTop}>
            {t.footer.backToTop} <Icon name="arrow-up" size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
