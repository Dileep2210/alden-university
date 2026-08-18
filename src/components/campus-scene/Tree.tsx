interface TreeProps {
  className?: string
  canopy?: string
}

export default function Tree({ className, canopy = '#3f6b4a' }: TreeProps) {
  return (
    <svg className={className} viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="50" cy="132" rx="30" ry="6" fill="rgba(15,30,61,0.12)" />
      <rect x="44" y="80" width="12" height="46" rx="3" fill="#6b4a35" />
      <circle cx="50" cy="52" r="38" fill={canopy} />
      <circle cx="28" cy="66" r="24" fill={canopy} opacity="0.9" />
      <circle cx="72" cy="66" r="24" fill={canopy} opacity="0.9" />
    </svg>
  )
}
