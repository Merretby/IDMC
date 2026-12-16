/*
 * Language-neutral division data: brand names, colours, logos, images and paths.
 * All translatable text lives in src/i18n (fr.ts / en.ts) under `divisions`.
 */

export type DivisionId = 'supply' | 'academy' | 'solution'
export type EnquiryType = 'general' | DivisionId

export interface Division {
  id: DivisionId
  /** Official brand name — never translated. */
  name: string
  fullName: string
  /** Language-neutral path; prefix with the language via useLang().to(). */
  path: string
  color: string
  logo: string
  /** Logo lockup without the small corporate tagline, for compact sizes. */
  logoCompact: string
  icon: string
  iconLight: string
  image: string
}

export const divisions: Division[] = [
  {
    id: 'supply',
    name: 'Supply',
    fullName: 'IDMC Supply',
    path: '/supply',
    color: '#61c6e5',
    logo: '/brand/supply-logo.svg',
    logoCompact: '/brand/supply-logo-compact.svg',
    icon: '/brand/supply-icon.svg',
    iconLight: '/brand/supply-icon-light.svg',
    image: '/images/supply-hero.jpg',
  },
  {
    id: 'academy',
    name: 'Academy',
    fullName: 'IDMC Academy',
    path: '/academy',
    color: '#0f766e',
    logo: '/brand/academy-logo.svg',
    logoCompact: '/brand/academy-logo-compact.svg',
    icon: '/brand/academy-icon.svg',
    iconLight: '/brand/academy-icon-light.svg',
    image: '/images/academy-hero.jpg',
  },
  {
    id: 'solution',
    name: 'Solution',
    fullName: 'IDMC Solution',
    path: '/solution',
    color: '#e07a5f',
    logo: '/brand/solution-logo.svg',
    logoCompact: '/brand/solution-logo-compact.svg',
    icon: '/brand/solution-icon.svg',
    iconLight: '/brand/solution-icon-light.svg',
    image: '/images/solution-hero.jpg',
  },
]

export const divisionById = (id: DivisionId) => divisions.find((d) => d.id === id)!

export const enquiryTypes: { id: EnquiryType; color: string }[] = [
  { id: 'general', color: '#091535' },
  { id: 'supply', color: '#61c6e5' },
  { id: 'academy', color: '#0f766e' },
  { id: 'solution', color: '#e07a5f' },
]

export const isEnquiryType = (v: string | null): v is EnquiryType =>
  v === 'general' || v === 'supply' || v === 'academy' || v === 'solution'
