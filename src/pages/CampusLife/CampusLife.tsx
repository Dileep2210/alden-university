import PageHero from '../../components/PageHero/PageHero'
import Reveal from '../../components/Reveal'
import Gallery from '../../components/Gallery/Gallery'
import { CLUBS, CAMPUS_PHOTOS, HERO_PHOTOS } from '../../data/mockData'
import './CampusLife.css'

const BADGES = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 21C12 21 4 15 4 9.5C4 6.5 6.5 4 9.5 4C10.9 4 12 4.7 12 4.7C12 4.7 13.1 4 14.5 4C17.5 4 20 6.5 20 9.5C20 15 12 21 12 21Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
    value: '150+',
    label: 'Student Clubs',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M4 21V9L12 3L20 9V21" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9 21V14H15V21" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
    value: '9',
    label: 'Residence Halls',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M6 3V21M18 3V21M6 8H10M6 13H10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    value: '6',
    label: 'Dining Halls',
  },
]

const HOUSING = [
  { name: 'Founders Hall', type: 'First-Year', copy: 'Double rooms, shared floor lounges, and a 24/7 study room right off the lobby.' },
  { name: 'Ridgeline Suites', type: 'Sophomore+', copy: 'Four-person suites with a shared common room and kitchenette.' },
  { name: 'The Commons', type: 'Upperclass', copy: 'Apartment-style living with full kitchens, a short walk from the quad.' },
]

const DINING = [
  { name: 'Great Hall', copy: 'The main dining commons — an all-you-can-eat rotating menu, open till 10pm.' },
  { name: 'Corner Café', copy: 'Grab-and-go sandwiches, coffee, and late-night snacks near the library.' },
  { name: 'The Green Plate', copy: 'Plant-forward menu with a build-your-own bowl station.' },
]

export default function CampusLife() {
  return (
    <div className="campus-life-page">
      <PageHero
        eyebrow="Campus Life"
        title={
          <>
            Life outside
            <br />
            the <em>classroom</em>.
          </>
        }
        copy="Nine residence halls, six dining halls, and 150+ clubs — most of them started by a student who couldn't find what they were looking for."
        badges={BADGES}
        image={HERO_PHOTOS.campusLife}
      />

      <section className="container gallery-section">
        <Reveal as="div" y={20}>
          <span className="section-eyebrow">Around Campus</span>
          <h2 className="section-heading">A day at Alden</h2>
        </Reveal>
        <Gallery photos={CAMPUS_PHOTOS} className="campus-life-gallery" />
      </section>

      <section className="container clubs-section">
        <Reveal as="div" y={20}>
          <span className="section-eyebrow">Clubs & Organizations</span>
          <h2 className="section-heading">Find your people</h2>
        </Reveal>

        <Reveal as="div" className="clubs-grid" stagger={0.04} y={20}>
          {CLUBS.map((c) => (
            <span className="club-chip" key={c}>
              {c}
            </span>
          ))}
        </Reveal>
      </section>

      <section className="container housing-section">
        <Reveal as="div" y={20}>
          <span className="section-eyebrow">Housing</span>
          <h2 className="section-heading">Where you'll live</h2>
        </Reveal>

        <Reveal as="div" className="life-grid-3" stagger={0.1} y={30}>
          {HOUSING.map((h) => (
            <div className="life-card" key={h.name}>
              <span className="life-card-tag">{h.type}</span>
              <h3>{h.name}</h3>
              <p>{h.copy}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="container dining-section">
        <Reveal as="div" y={20}>
          <span className="section-eyebrow">Dining</span>
          <h2 className="section-heading">Where you'll eat</h2>
        </Reveal>

        <Reveal as="div" className="life-grid-3" stagger={0.1} y={30}>
          {DINING.map((d) => (
            <div className="life-card" key={d.name}>
              <h3>{d.name}</h3>
              <p>{d.copy}</p>
            </div>
          ))}
        </Reveal>
      </section>
    </div>
  )
}
