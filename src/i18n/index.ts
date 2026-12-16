import { useParams } from 'react-router-dom'
import { fr, type Dict } from './fr'
import { en } from './en'

export const LANGS = ['fr', 'en'] as const
export type Lang = (typeof LANGS)[number]
export const DEFAULT_LANG: Lang = 'fr'

const dictionaries: Record<Lang, Dict> = { fr, en }
const STORAGE_KEY = 'idmc-lang'

export const isLang = (v: unknown): v is Lang => v === 'fr' || v === 'en'

/** The visitor's saved language, or French if they never chose one. */
export function getStoredLang(): Lang {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return isLang(v) ? v : DEFAULT_LANG
  } catch {
    return DEFAULT_LANG
  }
}

export function storeLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    /* storage unavailable (private mode): the URL still carries the language */
  }
}

/** Removes the /fr or /en prefix: "/fr/supply" -> "/supply", "/en" -> "". */
export const stripLang = (pathname: string) => pathname.replace(/^\/(fr|en)(?=\/|$)/, '')

/**
 * Current language (from the URL), its dictionary, and a helper that turns a
 * language-neutral path ("/supply", "/contact?type=academy") into a localized one.
 */
export function useLang() {
  const params = useParams()
  const lang: Lang = isLang(params.lang) ? params.lang : DEFAULT_LANG
  const to = (path: string) => `/${lang}${path === '/' ? '' : path}`
  return { lang, t: dictionaries[lang], to }
}

export type { Dict }
