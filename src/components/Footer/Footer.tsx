import { NavLink } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top container">
        <div className="footer-brand">
          <div className="logo">
            <span className="logo-mark">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L21 6V11C21 16 17.5 20 12 22C6.5 20 3 16 3 11V6L12 2Z" fill="#0F1E3D" />
                <path d="M8 11.5L11 14.5L16 8.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            Alden University
          </div>
          <p>60+ programs, a 12:1 student-faculty ratio, and a campus built for people who want to do the work.</p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <span className="footer-col-title">Explore</span>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/academics">Academics</NavLink>
            <NavLink to="/admissions">Admissions</NavLink>
            <NavLink to="/campus-life">Campus Life</NavLink>
            <NavLink to="/faculty">Faculty</NavLink>
            <NavLink to="/events">Events</NavLink>
          </div>
          <div className="footer-col">
            <span className="footer-col-title">Apply</span>
            <NavLink to="/apply">Start an Application</NavLink>
            <NavLink to="/contact">Contact Admissions</NavLink>
            <a href="#top">Financial Aid</a>
          </div>
          <div className="footer-col">
            <span className="footer-col-title">Follow</span>
            <a href="#top">Instagram</a>
            <a href="#top">LinkedIn</a>
            <a href="#top">YouTube</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom container">
        <span>&copy; {new Date().getFullYear()} Alden University. All rights reserved.</span>
        <span>1 College Way, Ashford</span>
      </div>
    </footer>
  )
}
