import { Reveal } from './Reveal'

interface Props {
  eyebrow?: string
  title: React.ReactNode
  intro?: React.ReactNode
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
  className?: string
}

export function SectionHeading({ eyebrow, title, intro, align = 'left', as: H = 'h2', className = '' }: Props) {
  return (
    <Reveal className={`section-heading section-heading--${align} ${className}`.trim()}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <H className={H === 'h1' ? 'display' : 'h2'}>{title}</H>
      {intro && <div className="lead">{intro}</div>}
    </Reveal>
  )
}
