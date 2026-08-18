interface IconProps {
  className?: string
  color?: string
}

export function CapIcon({ className, color = '#0f1e3d' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 60 44" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M30 4L58 16L30 28L2 16Z" fill={color} />
      <path d="M16 20V30C16 33 22 36 30 36C38 36 44 33 44 30V20L30 26Z" fill={color} opacity="0.85" />
      <circle cx="52" cy="17" r="2" fill="#d9a441" />
      <line x1="52" y1="17" x2="52" y2="32" stroke="#d9a441" strokeWidth="1.6" />
      <circle cx="52" cy="34" r="2.4" fill="#d9a441" />
    </svg>
  )
}

export function BookIcon({ className, color = '#7a2e2e' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 50 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M25 8C21 5 12 4 5 6V32C12 30 21 31 25 34C29 31 38 30 45 32V6C38 4 29 5 25 8Z" fill={color} />
      <path d="M25 8V34" stroke="#f2ece0" strokeWidth="1.4" opacity="0.6" />
      <path d="M9 12H19M9 18H19" stroke="#f2ece0" strokeWidth="1.4" opacity="0.5" strokeLinecap="round" />
      <path d="M31 12H41M31 18H41" stroke="#f2ece0" strokeWidth="1.4" opacity="0.5" strokeLinecap="round" />
    </svg>
  )
}
