import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../../components/PageHero/PageHero'
import Reveal from '../../components/Reveal'
import AnimatedBar from '../../components/AnimatedBar'
import { ADMISSION_STEPS, UNDERGRAD_REQUIREMENTS, GRAD_REQUIREMENTS, TUITION, FAQS, HERO_PHOTOS } from '../../data/mockData'
import './Admissions.css'

const BADGES = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="5" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 10H20M8 3V7M16 3V7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    value: 'Jan 15',
    label: 'Regular Deadline',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 21C12 21 4 15 4 9.5C4 6.5 6.5 4 9.5 4C10.9 4 12 4.7 12 4.7C12 4.7 13.1 4 14.5 4C17.5 4 20 6.5 20 9.5C20 15 12 21 12 21Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
    value: 'Test-Optional',
    label: 'SAT/ACT Not Required',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L14.5 8.5L21 9L16 13.5L17.5 20L12 16.5L6.5 20L8 13.5L3 9L9.5 8.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
    value: '90%+',
    label: 'Receive Aid',
  },
]

const maxTuition = Math.max(...TUITION.map((t) => t.perYear))

export default function Admissions() {
  const [level, setLevel] = useState<'Undergraduate' | 'Graduate'>('Undergraduate')
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const requirements = level === 'Undergraduate' ? UNDERGRAD_REQUIREMENTS : GRAD_REQUIREMENTS

  return (
    <div className="admissions-page">
      <PageHero
        eyebrow="Admissions"
        title={
          <>
            Five steps.
            <br />
            No <em>guesswork</em>.
          </>
        }
        copy="Here's exactly what admissions is looking for, what it costs, and when to have it all in — no hidden steps."
        badges={BADGES}
        image={HERO_PHOTOS.admissions}
      />

      <section className="container steps-section">
        <Reveal as="div" y={20}>
          <span className="section-eyebrow">The Process</span>
          <h2 className="section-heading">How to apply</h2>
        </Reveal>

        <Reveal as="div" className="steps-grid" stagger={0.1} y={30}>
          {ADMISSION_STEPS.map((s) => (
            <div className="step-card" key={s.step}>
              <span className="step-number">{s.step}</span>
              <h3>{s.title}</h3>
              <p>{s.copy}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="container requirements-section">
        <Reveal as="div" y={20}>
          <span className="section-eyebrow">What You'll Need</span>
          <h2 className="section-heading">Requirements</h2>
        </Reveal>

        <div className="level-toggle">
          {(['Undergraduate', 'Graduate'] as const).map((l) => (
            <button key={l} type="button" className={`level-tab${level === l ? ' active' : ''}`} onClick={() => setLevel(l)}>
              {l}
            </button>
          ))}
        </div>

        <Reveal as="div" className="requirements-grid" stagger={0.08} y={20} key={level}>
          {requirements.map((r) => (
            <div className="requirement-card" key={r.label}>
              <h4>{r.label}</h4>
              <p>{r.detail}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="container tuition-section">
        <Reveal as="div" className="tuition-panel" y={30}>
          <span className="section-eyebrow">Cost</span>
          <h2 className="section-heading">Tuition &amp; fees, per year</h2>

          <div className="tuition-bars">
            {TUITION.map((t) => (
              <div className="tuition-row" key={t.label}>
                <span className="tuition-label">{t.label}</span>
                <div className="tuition-track">
                  <AnimatedBar className="tuition-fill" width={`${(t.perYear / maxTuition) * 100}%`} />
                </div>
                <span className="tuition-amount">${t.perYear.toLocaleString()}</span>
              </div>
            ))}
          </div>

          <p className="tuition-note">
            Over 90% of Alden students receive some form of financial aid. We meet full demonstrated need for
            admitted undergraduates.
          </p>
        </Reveal>
      </section>

      <section className="container faq-section">
        <Reveal as="div" y={20}>
          <span className="section-eyebrow">Good to Know</span>
          <h2 className="section-heading">Frequently asked</h2>
        </Reveal>

        <div className="faq-list">
          {FAQS.map((item, i) => {
            const open = openFaq === i
            return (
              <div className={`faq-item${open ? ' open' : ''}`} key={item.q}>
                <button type="button" className="faq-question" onClick={() => setOpenFaq(open ? null : i)} aria-expanded={open}>
                  {item.q}
                  <span className="faq-toggle">{open ? '−' : '+'}</span>
                </button>
                <div className="faq-answer" style={{ maxHeight: open ? '200px' : '0px' }}>
                  <p>{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <Reveal as="section" className="container admissions-cta" y={30}>
        <h2 className="section-heading">Ready when you are</h2>
        <p>The application takes about 20 minutes. You can save and come back anytime.</p>
        <Link to="/apply" className="btn btn-primary">
          Start Your Application
        </Link>
      </Reveal>
    </div>
  )
}
