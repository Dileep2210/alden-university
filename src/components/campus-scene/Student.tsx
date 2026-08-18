interface StudentProps {
  className?: string
  color?: string
}

/** A simple flat silhouette figure, mid-stride, used for the campus walkway. */
export default function Student({ className, color = '#16294f' }: StudentProps) {
  return (
    <svg className={className} viewBox="0 0 40 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="20" cy="76" rx="12" ry="3" fill="rgba(15,30,61,0.15)" />
      <circle cx="20" cy="12" r="8" fill={color} />
      <path d="M12 26 Q20 20 28 26 L30 52 L22 52 L20 40 L18 52 L10 52 Z" fill={color} />
      <path d="M10 52 L6 72 L12 73 L17 54 Z" fill={color} />
      <path d="M22 52 L27 71 L33 69 L25 52 Z" fill={color} />
      <path d="M11 30 L2 44 L7 47 L15 34 Z" fill={color} />
      <path d="M27 30 L37 42 L32 46 L24 34 Z" fill={color} />
    </svg>
  )
}
