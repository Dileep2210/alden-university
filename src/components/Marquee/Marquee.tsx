import './Marquee.css'

interface MarqueeProps {
  items: string[]
  speed?: number
}

/**
 * A continuously auto-scrolling ticker, reused between the last section and
 * the footer on every page — the recurring motion motif that carries the
 * site's energy through the whole experience, the same role the animated
 * road strip plays on the bus-travel site.
 */
export default function Marquee({ items, speed = 32 }: MarqueeProps) {
  const track = [...items, ...items]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track" style={{ animationDuration: `${speed}s` }}>
        {track.map((item, i) => (
          <span className="marquee-item" key={i}>
            {item}
            <span className="marquee-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
