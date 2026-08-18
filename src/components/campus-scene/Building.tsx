interface BuildingProps {
  className?: string
}

/** Flat-illustration academic hall with a clocktower — the campus's centerpiece. */
export default function Building({ className }: BuildingProps) {
  return (
    <svg className={className} viewBox="0 0 420 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* steps */}
      <path d="M40 300 L380 300 L360 280 L60 280 Z" fill="#c9beac" />
      <path d="M55 280 L365 280 L350 262 L70 262 Z" fill="#d8cebd" />

      {/* main hall */}
      <rect x="70" y="178" width="280" height="84" fill="#132a52" />
      {/* pediment roof */}
      <path d="M60 178 L210 128 L360 178 Z" fill="#0f1e3d" />
      <path d="M60 178 L360 178 L360 186 L60 186 Z" fill="#d9a441" />

      {/* columns */}
      {[92, 132, 172, 228, 268, 308].map((x) => (
        <rect key={x} x={x} y="192" width="14" height="70" fill="#f2ece0" />
      ))}

      {/* entrance */}
      <rect x="192" y="212" width="36" height="50" rx="4" fill="#0a1730" />
      <rect x="192" y="212" width="36" height="10" fill="#d9a441" opacity="0.7" />

      {/* tower */}
      <rect x="182" y="56" width="56" height="128" fill="#0f1e3d" />
      <rect x="182" y="56" width="56" height="8" fill="#d9a441" />

      {/* tower windows */}
      <rect x="200" y="130" width="20" height="26" rx="3" fill="#f2ece0" opacity="0.85" />

      {/* clock */}
      <circle cx="210" cy="96" r="22" fill="#f6efdf" stroke="#d9a441" strokeWidth="3" />
      <circle cx="210" cy="96" r="2.4" fill="#0f1e3d" />
      <line x1="210" y1="96" x2="210" y2="84" stroke="#0f1e3d" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="210" y1="96" x2="219" y2="100" stroke="#0f1e3d" strokeWidth="2.4" strokeLinecap="round" />

      {/* tower roof */}
      <path d="M176 56 L210 24 L244 56 Z" fill="#7a2e2e" />
      <rect x="208" y="8" width="4" height="18" fill="#5c2222" />
      <path d="M212 8 L228 14 L212 20 Z" fill="#d9a441" className="campus-flag" />

      {/* facade shading */}
      <rect x="70" y="178" width="280" height="84" fill="#0a1730" opacity="0.18" />
    </svg>
  )
}
