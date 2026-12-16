/**
 * Contact details are taken from the official IDMC brochure
 * ("4.Depliant VF GENERAL"). Social handles are listed there without URLs,
 * so no social links are rendered until the real URLs are provided.
 */
export const site = {
  email: 'info@idmc.ma',
  phones: [
    { label: '06 66 62 00 99', href: 'tel:+212666620099' },
    { label: '05 22 29 24 63', href: 'tel:+212522292463' },
  ],
  /** Official tagline — kept in English in both languages, as in the charter. */
  tagline: 'Inspiring Change • Improving Health',
}

/** Header navigation (labels come from the dictionary `nav` keys). Contact is the separate button. */
export const navItems = [
  { path: '/', key: 'home' },
  { path: '/about', key: 'about' },
  { path: '/supply', key: 'supply', accent: '#61c6e5' },
  { path: '/academy', key: 'academy', accent: '#0f766e' },
  { path: '/solution', key: 'solution', accent: '#e07a5f' },
] as const
