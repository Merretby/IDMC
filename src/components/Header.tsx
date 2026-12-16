import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navItems, site } from '../data/site'
import { LANGS, stripLang, storeLang, useLang } from '../i18n'
import { Icon } from './Icon'

/** FR | EN switcher: keeps the current page, query (e.g. ?type=supply) and scroll position. */
function LangSwitch({ className = '' }: { className?: string }) {
  const { lang, t } = useLang()
  const { pathname, search, hash } = useLocation()
  const rest = stripLang(pathname)

  return (
    <div className={`lang-switch ${className}`.trim()} role="group" aria-label={t.nav.language}>
      {LANGS.map((l, i) => (
        <span key={l} className="lang-switch__item">
          {i > 0 && (
            <span className="lang-switch__sep" aria-hidden="true">
              |
            </span>
          )}
          <Link
            to={`/${l}${rest}${search}${hash}`}
            preventScrollReset
            replace
            lang={l}
            hrefLang={l}
            className={`lang-switch__link ${l === lang ? 'is-active' : ''}`}
            aria-current={l === lang ? 'true' : undefined}
            aria-label={t.nav.switchTo[l]}
            onClick={() => storeLang(l)}
          >
            {l.toUpperCase()}
          </Link>
        </span>
      ))}
    </div>
  )
}

export function Header() {
  const { pathname } = useLocation()
  const { t, to } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('menu-open')
    }
  }, [open])

  const onSamePage = (target: string) => {
    setOpen(false)
    if (target === pathname) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isHome = stripLang(pathname) === ''
  const dark = isHome && !scrolled && !open

  return (
    <>
      <header className={`site-header ${dark ? 'site-header--dark' : ''} ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="container site-header__inner">
          <Link to={to('/')} className="site-header__logo" aria-label={t.nav.homeAria} onClick={() => onSamePage(to('/'))}>
            <img src="/brand/idmc-wordmark.svg" alt="IDMC" className="logo-on-light" width="132" height="36" />
            <img src="/brand/idmc-wordmark-light.svg" alt="" aria-hidden="true" className="logo-on-dark" width="132" height="36" />
          </Link>

          <nav className="site-nav" aria-label={t.nav.mainNav}>
            <ul>
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={to(item.path)}
                    end={item.path === '/'}
                    className="site-nav__link"
                    style={'accent' in item ? ({ '--link-accent': item.accent } as React.CSSProperties) : undefined}
                    onClick={() => onSamePage(to(item.path))}
                  >
                    {t.nav[item.key]}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <LangSwitch className="site-header__lang" />

          <Link to={to('/contact')} className="btn btn--primary btn--sm site-header__cta" onClick={() => onSamePage(to('/contact'))}>
            <span>{t.nav.contactUs}</span>
          </Link>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav className="container" aria-label={t.nav.mobileNav}>
          <ul className="mobile-menu__list">
            {navItems.map((item, i) => (
              <li key={item.path} style={{ '--i': i } as React.CSSProperties}>
                <NavLink
                  to={to(item.path)}
                  end={item.path === '/'}
                  className="mobile-menu__link"
                  style={'accent' in item ? ({ '--link-accent': item.accent } as React.CSSProperties) : undefined}
                  onClick={() => onSamePage(to(item.path))}
                >
                  <span className="mobile-menu__num">0{i + 1}</span>
                  {t.nav[item.key]}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mobile-menu__actions">
            <Link to={to('/contact')} className="btn btn--primary" onClick={() => onSamePage(to('/contact'))}>
              <span>{t.nav.contactUs}</span>
              <Icon name="arrow-right" size={18} className="btn__icon" />
            </Link>
          </div>
          <div className="mobile-menu__footer">
            <a href={`mailto:${site.email}`}>
              <Icon name="mail" size={18} /> {site.email}
            </a>
            <a href={site.phones[0].href}>
              <Icon name="phone" size={18} /> {site.phones[0].label}
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
