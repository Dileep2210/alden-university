import { useEffect, useRef, useState, type ReactNode } from 'react'
import { gsap } from 'gsap'
import PageIntro from '../../components/PageIntro'
import Stepper from './Stepper'
import { EMPTY_APPLICATION, ENTRY_TERMS, validateStep, type ApplicationData, type ApplyErrors } from './applyTypes'
import { PROGRAMS } from '../../data/mockData'
import './Apply.css'

function generateAppId() {
  const num = Math.floor(10000 + Math.random() * 89999)
  return `ALD-${new Date().getFullYear()}-${num}`
}

export default function Apply() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState<ApplicationData>(EMPTY_APPLICATION)
  const [errors, setErrors] = useState<ApplyErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [appId, setAppId] = useState('')
  const stepRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!stepRef.current) return
    gsap.fromTo(stepRef.current, { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' })
  }, [step])

  const update = (field: keyof ApplicationData, value: string) => {
    setData((d) => ({ ...d, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const goNext = () => {
    const stepErrors = validateStep(step, data)
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors)
      return
    }
    setErrors({})
    setStep((s) => Math.min(s + 1, 4))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goBack = () => {
    setStep((s) => Math.max(s - 1, 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const editStep = (target: number) => {
    setStep(target)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = () => {
    setAppId(generateAppId())
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const startOver = () => {
    setData(EMPTY_APPLICATION)
    setErrors({})
    setStep(1)
    setSubmitted(false)
  }

  const selectedProgram = PROGRAMS.find((p) => p.id === data.programId)

  if (submitted) {
    return (
      <div className="apply-page">
        <div className="container confirmation">
          <div className="confirmation-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="section-eyebrow">Application Received</span>
          <h1 className="section-heading">You're officially in the pool, {data.firstName}.</h1>
          <p className="confirmation-id">
            Confirmation ID: <strong>{appId}</strong>
          </p>
          <p className="confirmation-copy">
            We've sent a copy of your application to <strong>{data.email}</strong>. Admissions will follow up
            within 4–6 weeks — sooner if your program requires an interview.
          </p>

          <div className="confirmation-summary">
            <div>
              <span>Program</span>
              <strong>{selectedProgram?.name ?? '—'}</strong>
            </div>
            <div>
              <span>Entry Term</span>
              <strong>{data.entryTerm}</strong>
            </div>
          </div>

          <button type="button" className="btn btn-outline" onClick={startOver}>
            Start Another Application
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="apply-page">
      <PageIntro
        eyebrow="Apply Now"
        title={
          <>
            Your application, <em>start to finish</em>.
          </>
        }
        copy="Four short steps. You can go back and change anything before you submit."
      />

      <div className="container apply-form-wrap">
        <Stepper current={step} />

        <div className="apply-step" ref={stepRef}>
          {step === 1 && (
            <div className="form-grid">
              <label>
                First Name
                <input value={data.firstName} onChange={(e) => update('firstName', e.target.value)} placeholder="Jordan" />
                {errors.firstName && <span className="field-error">{errors.firstName}</span>}
              </label>
              <label>
                Last Name
                <input value={data.lastName} onChange={(e) => update('lastName', e.target.value)} placeholder="Taylor" />
                {errors.lastName && <span className="field-error">{errors.lastName}</span>}
              </label>
              <label>
                Email
                <input type="email" value={data.email} onChange={(e) => update('email', e.target.value)} placeholder="jordan@example.com" />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </label>
              <label>
                Phone
                <input value={data.phone} onChange={(e) => update('phone', e.target.value)} placeholder="(555) 123-4567" />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </label>
              <label>
                Date of Birth
                <input type="date" value={data.dob} onChange={(e) => update('dob', e.target.value)} />
                {errors.dob && <span className="field-error">{errors.dob}</span>}
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="form-grid">
              <label className="span-2">
                Program
                <select value={data.programId} onChange={(e) => update('programId', e.target.value)}>
                  <option value="">Select a program...</option>
                  {PROGRAMS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — {p.level}
                    </option>
                  ))}
                </select>
                {errors.programId && <span className="field-error">{errors.programId}</span>}
              </label>
              <label className="span-2">
                Entry Term
                <select value={data.entryTerm} onChange={(e) => update('entryTerm', e.target.value)}>
                  <option value="">Select a term...</option>
                  {ENTRY_TERMS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {errors.entryTerm && <span className="field-error">{errors.entryTerm}</span>}
              </label>
            </div>
          )}

          {step === 3 && (
            <div className="form-grid">
              <label>
                Prior School
                <input value={data.priorSchool} onChange={(e) => update('priorSchool', e.target.value)} placeholder="Northgate High School" />
                {errors.priorSchool && <span className="field-error">{errors.priorSchool}</span>}
              </label>
              <label>
                GPA (0.0–4.0)
                <input value={data.gpa} onChange={(e) => update('gpa', e.target.value)} placeholder="3.7" />
                {errors.gpa && <span className="field-error">{errors.gpa}</span>}
              </label>
              <label className="span-2">
                Personal Statement
                <textarea
                  rows={6}
                  value={data.statement}
                  onChange={(e) => update('statement', e.target.value)}
                  placeholder="Tell us something an application form usually doesn't ask..."
                />
                <span className="field-hint">{data.statement.trim().length} characters (50 minimum)</span>
                {errors.statement && <span className="field-error">{errors.statement}</span>}
              </label>
            </div>
          )}

          {step === 4 && (
            <div className="review-grid">
              <ReviewSection title="Personal Info" onEdit={() => editStep(1)}>
                <ReviewRow label="Name" value={`${data.firstName} ${data.lastName}`} />
                <ReviewRow label="Email" value={data.email} />
                <ReviewRow label="Phone" value={data.phone} />
                <ReviewRow label="Date of Birth" value={data.dob} />
              </ReviewSection>

              <ReviewSection title="Program" onEdit={() => editStep(2)}>
                <ReviewRow label="Program" value={selectedProgram?.name ?? '—'} />
                <ReviewRow label="Entry Term" value={data.entryTerm} />
              </ReviewSection>

              <ReviewSection title="Academic Background" onEdit={() => editStep(3)}>
                <ReviewRow label="Prior School" value={data.priorSchool} />
                <ReviewRow label="GPA" value={data.gpa} />
                <ReviewRow label="Statement" value={`${data.statement.slice(0, 120)}${data.statement.length > 120 ? '…' : ''}`} />
              </ReviewSection>
            </div>
          )}
        </div>

        <div className="apply-actions">
          {step > 1 && (
            <button type="button" className="btn btn-outline" onClick={goBack}>
              Back
            </button>
          )}
          <div className="apply-actions-spacer" />
          {step < 4 ? (
            <button type="button" className="btn btn-primary" onClick={goNext}>
              Continue
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={handleSubmit}>
              Submit Application
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function ReviewSection({ title, onEdit, children }: { title: string; onEdit: () => void; children: ReactNode }) {
  return (
    <div className="review-section">
      <div className="review-section-head">
        <h3>{title}</h3>
        <button type="button" onClick={onEdit}>
          Edit
        </button>
      </div>
      {children}
    </div>
  )
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="review-row">
      <span>{label}</span>
      <strong>{value || '—'}</strong>
    </div>
  )
}
