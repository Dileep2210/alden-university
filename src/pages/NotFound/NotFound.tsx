import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal'
import './NotFound.css'

export default function NotFound() {
  return (
    <div className="not-found">
      <Reveal as="div" className="not-found-content" y={30}>
        <span className="section-eyebrow">404</span>
        <h1 className="section-heading">
          This page skipped <em>class.</em>
        </h1>
        <p>The page you're looking for doesn't exist — or graduated without telling anyone.</p>
        <Link to="/" className="btn btn-primary">
          Back to Campus
        </Link>
      </Reveal>
    </div>
  )
}
