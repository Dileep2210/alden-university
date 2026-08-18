import { Link } from 'react-router-dom'
import CampusScene from '../../components/campus-scene/CampusScene'
import HomeSections from './HomeSections'
import './Home.css'

const QUICK_FACTS = [
  { value: '1897', label: 'Founded' },
  { value: '60+', label: 'Programs' },
  { value: '#42', label: 'National Rank' },
  { value: '12:1', label: 'Faculty Ratio' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <CampusScene />
        <div className="hero-overlay container">
          <div className="hero-copy">
            <span className="pill-tag">✦ Est. 1897 — Ashford</span>
            <h1 className="hero-title">
              Where ambition
              <br />
              <span className="accent">finds its ground.</span>
            </h1>
            <p className="hero-sub">
              60+ programs, a 12:1 student-faculty ratio, and a campus built for people who want to do the
              work — not just talk about it.
            </p>
            <div className="hero-cta-group">
              <Link to="/apply" className="btn btn-primary">
                Start Your Application
              </Link>
              <Link to="/academics" className="btn btn-outline hero-btn-outline">
                Explore Programs
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-quickfacts container">
          {QUICK_FACTS.map((f) => (
            <div className="quickfact" key={f.label}>
              <span>{f.value}</span>
              <small>{f.label}</small>
            </div>
          ))}
        </div>
      </section>

      <HomeSections />
    </>
  )
}
