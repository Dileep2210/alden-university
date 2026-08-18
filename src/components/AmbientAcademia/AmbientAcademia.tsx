import { useEffect, useRef } from 'react'
import './AmbientAcademia.css'

const SHAPES = [
  // graduation cap
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 44'%3E%3Cpath d='M30 4L58 16L30 28L2 16Z' fill='%23274172'/%3E%3Cpath d='M16 20V30C16 33 22 36 30 36C38 36 44 33 44 30V20L30 26Z' fill='%23274172' opacity='0.85'/%3E%3C/svg%3E",
  // book
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 50 40'%3E%3Cpath d='M25 8C21 5 12 4 5 6V32C12 30 21 31 25 34C29 31 38 30 45 32V6C38 4 29 5 25 8Z' fill='%23a5624b'/%3E%3C/svg%3E",
]

/**
 * A continuous, very subtle stream of drifting graduation caps and books
 * behind every page — the site-wide ambient layer, the same role the rising
 * bubbles play on the soda site and the drifting clouds play on the bus site.
 */
export default function AmbientAcademia() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const spawn = () => {
      const item = document.createElement('div')
      item.className = 'ambient-item'
      const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)]
      item.style.backgroundImage = `url("${shape}")`
      const size = Math.random() * 34 + 26
      item.style.width = `${size}px`
      item.style.top = `${Math.random() * 85}%`
      item.style.setProperty('--peak-opacity', String(Math.random() * 0.22 + 0.16))
      const spinSign = Math.random() > 0.5 ? 1 : -1
      item.style.setProperty('--spin', `${spinSign * 25}deg`)

      const duration = Math.random() * 30 + 34
      item.style.animation = `ambientFloat ${duration}s linear forwards`

      container.appendChild(item)
      setTimeout(() => item.remove(), duration * 1000)
    }

    spawn()
    const seedTimeouts = [700, 1800, 3200].map((t) => setTimeout(spawn, t))
    const interval = window.setInterval(spawn, 5500)

    return () => {
      window.clearInterval(interval)
      seedTimeouts.forEach(clearTimeout)
    }
  }, [])

  return <div className="ambient-academia" ref={containerRef} aria-hidden="true" />
}
