import type { ReactNode } from 'react'
import Reveal from '../Reveal'
import './PageHero.css'

export interface HeroBadge {
  icon: ReactNode
  value: string
  label: string
}

interface PageHeroProps {
  eyebrow: string
  title: ReactNode
  copy: string
  badges: HeroBadge[]
  /** A real campus photo behind the gradient scrim — optional so the hero
   * still works with just the gradient if no photo is supplied. */
  image?: string
}

/** A bold gradient hero banner (optionally over a real campus photo) with
 * floating stat badges, used to give each secondary page its own strong
 * opening moment distinct from the homepage's illustrated campus scene. */
export default function PageHero({ eyebrow, title, copy, badges, image }: PageHeroProps) {
  return (
    <section className="page-hero">
      {image && <img className="page-hero-photo" src={image} alt="" aria-hidden="true" loading="eager" />}
      <div className="page-hero-scrim" />
      <div className="page-hero-glow" />
      <div className="container page-hero-content">
        <Reveal as="div" className="page-hero-copy" y={26}>
          <span className="pill-tag light">{eyebrow}</span>
          <h1 className="page-hero-title">{title}</h1>
          <p className="page-hero-text">{copy}</p>
        </Reveal>

        <Reveal as="div" className="page-hero-badges" stagger={0.12} y={26} delay={0.15}>
          {badges.map((b, i) => (
            <div className={`hero-badge hero-badge-${i % 3}`} key={b.label}>
              <span className="hero-badge-icon">{b.icon}</span>
              <span className="hero-badge-value">{b.value}</span>
              <span className="hero-badge-label">{b.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
