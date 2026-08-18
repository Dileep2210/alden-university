import { useMemo, useState } from 'react'
import PageHero from '../../components/PageHero/PageHero'
import Reveal from '../../components/Reveal'
import { DEPARTMENTS, FACULTY, HERO_PHOTOS } from '../../data/mockData'
import './Faculty.css'

const BADGES = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 20C4 16 7.5 14 12 14C16.5 14 20 16 20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    value: '450+',
    label: 'Faculty Members',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 3L21 8L12 13L3 8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
    value: '92%',
    label: 'Hold Terminal Degrees',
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

export default function Faculty() {
  const [dept, setDept] = useState('All')
  const filtered = useMemo(() => (dept === 'All' ? FACULTY : FACULTY.filter((f) => f.department === dept)), [dept])

  return (
    <div className="faculty-page">
      <PageHero
        eyebrow="Faculty"
        title={
          <>
            Taught by people
            <br />
            who still <em>practice</em>.
          </>
        }
        copy="Most Alden faculty are still active in their field — publishing, consulting, or practicing — not just teaching from a decade-old syllabus."
        badges={BADGES}
        image={HERO_PHOTOS.faculty}
      />

      <section className="container faculty-filter-section">
        <div className="filter-chips">
          <button className={`chip${dept === 'All' ? ' active' : ''}`} onClick={() => setDept('All')} type="button">
            All Departments
          </button>
          {DEPARTMENTS.map((d) => (
            <button key={d} className={`chip${dept === d ? ' active' : ''}`} onClick={() => setDept(d)} type="button">
              {d}
            </button>
          ))}
        </div>

        <Reveal as="div" className="faculty-grid" stagger={0.08} y={30} key={dept}>
          {filtered.map((f) => (
            <div className="faculty-card" key={f.name}>
              <div className="faculty-photo-wrap">
                <img className="faculty-photo" src={f.image} alt={f.name} loading="lazy" />
                <span className="faculty-dept-tag">{f.department}</span>
              </div>
              <div className="faculty-card-body">
                <h3>{f.name}</h3>
                <span className="faculty-title">{f.title}</span>
                <p>{f.bio}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </section>
    </div>
  )
}
