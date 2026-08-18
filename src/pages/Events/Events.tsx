import { useMemo, useState } from 'react'
import PageHero from '../../components/PageHero/PageHero'
import Reveal from '../../components/Reveal'
import { EVENTS, HERO_PHOTOS } from '../../data/mockData'
import './Events.css'

const BADGES = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="5" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 10H20M8 3V7M16 3V7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    value: '80+',
    label: 'Events per Year',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 21C12 21 4 15 4 9.5C4 6.5 6.5 4 9.5 4C10.9 4 12 4.7 12 4.7C12 4.7 13.1 4 14.5 4C17.5 4 20 6.5 20 9.5C20 15 12 21 12 21Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
    value: 'Free',
    label: 'Open House Tours',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 7V12L15 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    value: 'Weekly',
    label: 'Info Sessions',
  },
]

const CATEGORIES = ['All', 'Academic', 'Athletics', 'Arts', 'Info Session'] as const

export default function Events() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All')

  const filtered = useMemo(() => {
    const list = category === 'All' ? EVENTS : EVENTS.filter((e) => e.category === category)
    return [...list].sort((a, b) => a.date.localeCompare(b.date))
  }, [category])

  return (
    <div className="events-page">
      <PageHero
        eyebrow="Events & News"
        title={
          <>
            Something's always
            <br />
            happening on <em>campus</em>.
          </>
        }
        copy="From open houses to design expos, here's what's coming up — and how to get on campus to see it for yourself."
        badges={BADGES}
        image={HERO_PHOTOS.events}
      />

      <section className="container events-section">
        <div className="filter-chips">
          {CATEGORIES.map((c) => (
            <button key={c} className={`chip${category === c ? ' active' : ''}`} onClick={() => setCategory(c)} type="button">
              {c}
            </button>
          ))}
        </div>

        <Reveal as="div" className="events-list" stagger={0.08} y={24} key={category}>
          {filtered.map((e) => {
            const d = new Date(`${e.date}T00:00:00`)
            return (
              <div className="event-card" key={e.id}>
                <div className="event-date">
                  <span className="event-month">{d.toLocaleDateString(undefined, { month: 'short' })}</span>
                  <span className="event-day">{d.getDate()}</span>
                </div>
                <div className="event-body">
                  <div className="event-top">
                    <span className="event-category">{e.category}</span>
                    <span className="event-location">{e.location}</span>
                  </div>
                  <h3>{e.title}</h3>
                  <p>{e.copy}</p>
                </div>
              </div>
            )
          })}
        </Reveal>
      </section>
    </div>
  )
}
