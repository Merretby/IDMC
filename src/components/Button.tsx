import { Link } from 'react-router-dom'
import { Icon } from './Icon'

type Variant = 'primary' | 'accent' | 'outline' | 'light' | 'outline-light' | 'text'

interface BaseProps {
  children: React.ReactNode
  variant?: Variant
  arrow?: boolean | 'down'
  className?: string
}

type LinkProps = BaseProps & { to: string; onClick?: never; type?: never; disabled?: never }
type ActionProps = BaseProps & {
  to?: never
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
}

export function Button(props: LinkProps | ActionProps) {
  const { children, variant = 'primary', arrow = false, className = '' } = props
  const cls = `btn btn--${variant} ${className}`.trim()
  const content = (
    <>
      <span>{children}</span>
      {arrow && <Icon name={arrow === 'down' ? 'arrow-down' : 'arrow-right'} size={18} className={`btn__icon ${arrow === 'down' ? 'btn__icon--down' : ''}`} />}
    </>
  )
  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={cls}>
        {content}
      </Link>
    )
  }
  return (
    <button type={props.type ?? 'button'} className={cls} onClick={props.onClick} disabled={props.disabled}>
      {content}
    </button>
  )
}
