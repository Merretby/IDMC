type IconName = 'arrow-right' | 'arrow-up' | 'arrow-down' | 'menu' | 'close' | 'mail' | 'phone' | 'check' | 'alert'

const paths: Record<IconName, React.ReactNode> = {
  'arrow-right': <path d="M4 12h15M13 6l6 6-6 6" />,
  'arrow-up': <path d="M12 20V5M6 11l6-6 6 6" />,
  'arrow-down': <path d="M12 4v15M6 13l6 6 6-6" />,
  menu: <path d="M3 7h18M3 12h18M3 17h12" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="M3.5 6l8.5 7 8.5-7" />
    </>
  ),
  phone: (
    <path d="M6.6 3.5h2.6l1.4 4.2-1.9 1.3a11.5 11.5 0 006.3 6.3l1.3-1.9 4.2 1.4v2.6A2.1 2.1 0 0118.4 19.5 15.4 15.4 0 014.5 5.6 2.1 2.1 0 016.6 3.5z" />
  ),
  check: <path d="M4.5 12.5l5 5 10-11" />,
  alert: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.2v.3" />
    </>
  ),
}

export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  )
}
