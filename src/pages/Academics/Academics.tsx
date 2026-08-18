import { useMemo, useState } from 'react'
import PageHero from '../../components/PageHero/PageHero'
import Reveal from '../../components/Reveal'
import { DEPARTMENTS, PROGRAMS, HERO_PHOTOS } from '../../data/mockData'
import './Academics.css'

const BADGES = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 3L21 8L12 13L3 8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M7 11V16C7 18 9 20 12 20C15 20 17 18 17 16V11" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
    value: '60+',
    label: 'Programs Offered',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M4 19V6C4 5 5 4 6 4H18C19 4 20 5 20 6V19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M4 19H20M8 4V19M8 9H20M8 14H20" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
      </svg>
    ),
    value: '6',
    label: 'Departments',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 20C4 16 7.5 14 12 14C16.5 14 20 16 20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    value: '12:1',
    label: 'Faculty Ratio',
  },
]

export default function Academics() {
  const [dept, setDept] = useState<string>('All')
  const [level, setLevel] = useState<'All' | 'Undergraduate' | 'Graduate'>('All')

  const filtered = useMemo(
    () =>
      PROGRAMS.filter((p) => (dept === 'All' || p.department === dept) && (level === 'All' || p.level === level)),
    [dept, level],
  )

  return (
    <div className="academics-page">
      <PageHero
        eyebrow="Academics"
        title={
          <>
            60+ programs.
            <br />
            One place to <em>start</em>.
          </>
        }
        copy="Every program pairs required coursework with hands-on practicums, labs, or clinical placements — because a degree should prove you can do the thing, not just describe it."
        badges={BADGES}
        image={HERO_PHOTOS.academics}
      />

      <section className="container academics-filters">
        <div className="filter-group">
          <span className="filter-label">Department</span>
          <div className="filter-chips">
            <button className={`chip${dept === 'All' ? ' active' : ''}`} onClick={() => setDept('All')} type="button">
              All
            </button>
            {DEPARTMENTS.map((d) => (
              <button key={d} className={`chip${dept === d ? ' active' : ''}`} onClick={() => setDept(d)} type="button">
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-label">Level</span>
          <div className="filter-chips">
            {(['All', 'Undergraduate', 'Graduate'] as const).map((l) => (
              <button key={l} className={`chip${level === l ? ' active' : ''}`} onClick={() => setLevel(l)} type="button">
                {l}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container programs-list-section">
        <p className="results-count">
          {filtered.length} program{filtered.length === 1 ? '' : 's'}
        </p>

        {filtered.length === 0 ? (
          <p className="no-results">No programs match those filters.</p>
        ) : (
          <Reveal as="div" className="program-list-grid" stagger={0.08} y={30}>
            {filtered.map((p) => (
              <div className="program-list-card" key={p.id}>
                <div className="program-list-top">
                  <span className="program-dept">{p.department}</span>
                  <span className="level-badge">{p.level}</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <div className="program-list-meta">
                  <span>{p.duration}</span>
                  <span>{p.credits} credits</span>
                </div>
              </div>
            ))}
          </Reveal>
        )}
      </section>
    </div>
  )
}
