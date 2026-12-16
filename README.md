# IDMC — International Dental & Medical Concept

Frontend demonstration website (React + Vite + React Router). Frontend only: no backend, database, API or email sending.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173 — it redirects to the French site at `/fr`.

- `npm run build` — production build into `dist/`
- `npm run preview` — serve the production build

## Languages

French is the primary and default language; English is secondary.

- URLs: `/fr`, `/fr/about`, `/fr/supply`, `/fr/academy`, `/fr/solution`, `/fr/contact` — and the same under `/en`.
- `/` redirects to `/fr`, or to the visitor's last choice (saved in `localStorage` as `idmc-lang`).
- The **FR | EN** switcher in the header keeps the current page, query (e.g. `?type=supply`) and scroll position.
- All text lives in `src/i18n/fr.ts` (source of truth) and `src/i18n/en.ts`. TypeScript fails the build if English is missing any French key.
- `<html lang>`, page titles, meta descriptions and `hreflang` alternates follow the active language.

## Structure

- `src/pages/` — Home, About, Supply, Academy, Solution, Contact, 404
- `src/components/` — Header, Footer, buttons, division cards, process steps, CTA band, division hero
- `src/i18n/` — French and English dictionaries, `useLang()` hook
- `src/data/` — language-neutral division data (colours, logos, images) and contact details
- `src/styles/global.css` — design system (charter colours, Montserrat, IDMC "one rounded corner" motif)
- `public/brand/` — official logos, extracted as vector SVG from `charte graphique idmc V1.pdf`
- `public/images/` — photography (Unsplash) and the IDMC building visual from the brochure

Division CTAs link to `/{lang}/contact?type=supply|academy|solution`, which preselects the enquiry type.
The contact form validates input and shows a success state, but sends nothing.
