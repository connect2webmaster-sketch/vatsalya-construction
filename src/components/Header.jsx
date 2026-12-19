
import { useState } from 'react'
import { Link } from 'react-router-dom'
import headerLogo from '../assets/images/Header-logo.png'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">

      {/* TOP BAR */}
      <div className="header-topbar">
        <div className="header-container topbar-inner">

          <div className="topbar-contact">
            <a href="tel:+919876543210">
              <span>☎</span> +91 98765 43210
            </a>

            <a href="mailto:info@vatsalyaconstruction.com">
              <span>✉</span> info@vatsalyaconstruction.com
            </a>

            <span className="topbar-location">
              <span>📍</span> Varanasi, Uttar Pradesh
            </span>
          </div>

          <div className="topbar-social">
            <span>Follow Us:</span>

            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="YouTube">▶</a>
            <a href="#" aria-label="LinkedIn">in</a>
          </div>

        </div>
      </div>

      {/* MAIN NAVIGATION */}
      <div className="header-main">
        <div className="header-container navbar-inner">

          <Link to="/" className="header-logo">
            <img src={headerLogo} alt="Vatsalya Construction" />
          </Link>

          <button
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>

          <nav className={`main-navigation ${menuOpen ? 'menu-open' : ''}`}>

            <Link to="/" className="nav-link active"
              onClick={() => setMenuOpen(false)}>
              Home
            </Link>

            <Link to="/about-us" className="nav-link"
              onClick={() => setMenuOpen(false)}>
              About Us
            </Link>

            <div className="nav-dropdown">
              <Link to="/services" className="nav-link">
                Our Services <span className="dropdown-arrow">⌄</span>
              </Link>

              <div className="dropdown-menu">
                <Link to="/services/residential">Residential Construction</Link>
                <Link to="/services/commercial">Commercial Construction</Link>
                <Link to="/services/renovation">Renovation</Link>
              </div>
            </div>

            <div className="nav-dropdown">
              <Link to="/projects" className="nav-link">
                Our Projects <span className="dropdown-arrow">⌄</span>
              </Link>

              <div className="dropdown-menu">
                <Link to="/projects/residential">Residential Projects</Link>
                <Link to="/projects/commercial">Commercial Projects</Link>
              </div>
            </div>

            <Link to="/testimonials" className="nav-link"
              onClick={() => setMenuOpen(false)}>
              Testimonials
            </Link>

            <Link to="/blog" className="nav-link"
              onClick={() => setMenuOpen(false)}>
              Blog
            </Link>

            <Link to="/contact-us" className="nav-link"
              onClick={() => setMenuOpen(false)}>
              Contact Us
            </Link>

            <Link
              to="/contact-us"
              className="header-quote-btn"
              onClick={() => setMenuOpen(false)}
            >
              Get a Quote <span>→</span>
            </Link>

          </nav>

        </div>
      </div>

    </header>
  )
}

export default Header
