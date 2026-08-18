import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal'
import Counter from '../../components/Counter'
import Gallery from '../../components/Gallery/Gallery'
import { PROGRAMS, TESTIMONIALS, CLUBS, CAMPUS_PHOTOS } from '../../data/mockData'
import './HomeSections.css'

const FEATURED_PROGRAMS = PROGRAMS.slice(0, 3)

const STATS: { to: number; decimals?: number; suffix: string; label: string }[] = [
  { to: 60, suffix: '+', label: 'Academic Programs' },
  { to: 12, suffix: ':1', label: 'Student-Faculty Ratio' },
  { to: 95, suffix: '%', label: 'Career Placement Rate' },
  { to: 6.4, decimals: 1, suffix: 'K', label: 'Enrolled Students' },
]

export default function HomeSections() {
  return (
    <>
      <section className="section programs-section container">
        <Reveal as="div" className="section-head" y={20}>
          <span className="section-eyebrow">Academics</span>
          <h2 className="section-heading">
            Programs built around <em>doing</em>, not just studying
          </h2>
        </Reveal>

        <Reveal as="div" className="program-grid" stagger={0.12} y={40}>
          {FEATURED_PROGRAMS.map((p) => (
            <Link to="/academics" className="program-card" key={p.id}>
              <span className="program-dept">{p.department}</span>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <div className="program-meta">
                <span>{p.level}</span>
                <span>{p.duration}</span>
              </div>
            </Link>
          ))}
        </Reveal>

        <Reveal as="div" y={20} delay={0.1} className="programs-cta">
          <Link to="/academics" className="btn btn-outline">
            View All 60+ Programs →
          </Link>
        </Reveal>
      </section>

      <Reveal as="section" className="stats-strip" stagger={0.1} y={20}>
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <span className="stat-value">
              <Counter to={s.to} decimals={s.decimals ?? 0} suffix={s.suffix} />
            </span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </Reveal>

      <section className="section gallery-section container">
        <Reveal as="div" className="section-head" y={20}>
          <span className="section-eyebrow">Around Campus</span>
          <h2 className="section-heading">A day at Alden, in pictures</h2>
        </Reveal>

        <Gallery photos={CAMPUS_PHOTOS.slice(0, 4)} />

        <Reveal as="div" y={20} delay={0.1} className="programs-cta">
          <Link to="/campus-life" className="btn btn-outline">
            See More of Campus →
          </Link>
        </Reveal>
      </section>

      <section className="section life-section container">
        <div className="life-grid">
          <Reveal as="div" className="life-copy" y={30}>
            <span className="section-eyebrow">Campus Life</span>
            <h2 className="section-heading">
              More than <em>150</em> ways to find your people
            </h2>
            <p>
              From robotics to a cappella, Alden's clubs run on student energy — most were started by
              students who couldn't find the thing they were looking for, so they built it.
            </p>
            <Link to="/campus-life" className="btn btn-primary">
              Explore Campus Life
            </Link>
          </Reveal>

          <Reveal as="div" className="life-clubs" stagger={0.05} y={20}>
            {CLUBS.slice(0, 8).map((c) => (
              <span className="club-chip" key={c}>
                {c}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section testimonials-section container">
        <Reveal as="div" className="section-head" y={20}>
          <span className="section-eyebrow">In Their Words</span>
          <h2 className="section-heading">Students who'd choose it again</h2>
        </Reveal>

        <Reveal as="div" className="testimonial-grid" stagger={0.1} y={40}>
          {TESTIMONIALS.map((t) => (
            <div className="testimonial-card" key={t.name}>
              <p>&ldquo;{t.quote}&rdquo;</p>
              <div className="testimonial-author">
                <span className="author-name">{t.name}</span>
                <span className="author-role">{t.role}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      <Reveal as="section" className="home-cta container" y={30}>
        <h2 className="section-heading">Ready to picture yourself here?</h2>
        <p>Applications open now for Fall 2027 — early action closes November 1.</p>
        <Link to="/apply" className="btn btn-primary">
          Start Your Application
        </Link>
      </Reveal>
    </>
  )
}
