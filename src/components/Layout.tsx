import { useEffect, useState } from 'react'
import { Navigate, Outlet, ScrollRestoration, useLocation, useParams } from 'react-router-dom'
import { getStoredLang, isLang, LANGS, stripLang, storeLang, useLang } from '../i18n'
import { Header } from './Header'
import { Footer } from './Footer'
import { Icon } from './Icon'

function BackToTop() {
  const { t } = useLang()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      type="button"
      className={`back-to-top ${show ? 'is-visible' : ''}`}
      aria-label={t.nav.backToTop}
      tabIndex={show ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <Icon name="arrow-up" size={20} />
    </button>
  )
}

/** "/" (and any unprefixed URL such as /about) -> the saved language, French by default. */
export function LangRedirect() {
  const { pathname, search, hash } = useLocation()
  const rest = pathname === '/' ? '' : pathname
  return <Navigate to={`/${getStoredLang()}${rest}${search}${hash}`} replace />
}

/** Keeps <html lang>, the saved language and hreflang alternates in sync with the URL. */
function useLanguageDocument(valid: boolean) {
  const { lang, t } = useLang()
  const { pathname } = useLocation()
  const rest = stripLang(pathname)

  useEffect(() => {
    if (!valid) return
    document.documentElement.lang = lang
    storeLang(lang)
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', t.meta.ogLocale)
  }, [valid, lang, t])

  useEffect(() => {
    if (!valid) return
    document.querySelectorAll('link[data-hreflang]').forEach((l) => l.remove())
    const origin = window.location.origin
    const add = (hreflang: string, href: string) => {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = hreflang
      link.href = href
      link.dataset.hreflang = ''
      document.head.appendChild(link)
    }
    LANGS.forEach((l) => add(l, `${origin}/${l}${rest}`))
    add('x-default', `${origin}/fr${rest}`)
  }, [valid, rest])
}

export function Layout() {
  const { lang } = useParams()
  const { pathname } = useLocation()
  const { t } = useLang()
  useLanguageDocument(isLang(lang))

  if (!isLang(lang)) return <LangRedirect />

  // Key on the language-neutral path: switching FR/EN re-renders text in place, without remounting the page.
  const pageKey = stripLang(pathname) || '/'

  return (
    <>
      <a href="#main" className="skip-link">
        {t.nav.skip}
      </a>
      <Header />
      <main id="main" key={pageKey} className="page-enter">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <ScrollRestoration />
    </>
  )
}
