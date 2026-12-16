import { useEffect } from 'react'

const BASE = 'IDMC — International Dental & Medical Concept'

export function usePageMeta(title: string | null, description: string) {
  useEffect(() => {
    document.title = title ? `${title} | IDMC` : BASE
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = description
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', document.title)
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', description)
  }, [title, description])
}
