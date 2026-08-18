import { useState, type FormEvent } from 'react'
import PageIntro from '../../components/PageIntro'
import Reveal from '../../components/Reveal'
import './Contact.css'

const CHANNELS = [
  { label: 'Admissions', value: 'admissions@alden.example' },
  { label: 'Financial Aid', value: 'finaid@alden.example' },
  { label: 'General Info', value: 'info@alden.example' },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="contact-page">
      <PageIntro
        eyebrow="Get In Touch"
        title={
          <>
            Questions before
            <br />
            you <em>apply?</em>
          </>
        }
        copy="Admissions counselors read every message — expect a real answer, not a form letter."
      />

      <Reveal as="section" className="container contact-grid" y={30}>
        <div className="contact-info">
          <h3>Reach us directly</h3>
          <ul className="channel-list">
            {CHANNELS.map((c) => (
              <li key={c.label}>
                <span className="channel-label">{c.label}</span>
                <span className="channel-value">{c.value}</span>
              </li>
            ))}
          </ul>
          <div className="channel-note">
            <span className="section-eyebrow">Visit Campus</span>
            <p>1 College Way, Ashford — campus tours run Monday through Saturday, 9am–3pm.</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted ? (
            <div className="form-success">
              <h3>Message sent!</h3>
              <p>Thanks for reaching out — we'll get back to you soon.</p>
            </div>
          ) : (
            <>
              <div className="form-row">
                <label>
                  Name
                  <input type="text" name="name" required placeholder="Jordan Taylor" />
                </label>
                <label>
                  Email
                  <input type="email" name="email" required placeholder="jordan@example.com" />
                </label>
              </div>
              <label>
                I'm interested in
                <select name="topic" defaultValue="">
                  <option value="" disabled>
                    Select a topic...
                  </option>
                  <option>Undergraduate Admissions</option>
                  <option>Graduate Admissions</option>
                  <option>Financial Aid</option>
                  <option>Campus Visit</option>
                  <option>Something else</option>
                </select>
              </label>
              <label>
                Message
                <textarea name="message" rows={5} required placeholder="What can we help with?" />
              </label>
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </>
          )}
        </form>
      </Reveal>
    </div>
  )
}
