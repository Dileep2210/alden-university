import './Stepper.css'

const STEPS = ['Personal Info', 'Program', 'Academic Background', 'Review']

export default function Stepper({ current }: { current: number }) {
  const progressPct = ((current - 1) / (STEPS.length - 1)) * 100

  return (
    <div className="stepper">
      <div className="stepper-track">
        <div className="stepper-fill" style={{ width: `${progressPct}%` }} />
      </div>
      <div className="stepper-nodes">
        {STEPS.map((label, i) => {
          const stepNum = i + 1
          const state = stepNum < current ? 'done' : stepNum === current ? 'active' : 'upcoming'
          return (
            <div className={`stepper-node stepper-node-${state}`} key={label}>
              <span className="stepper-dot">{state === 'done' ? '✓' : stepNum}</span>
              <span className="stepper-label">{label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
