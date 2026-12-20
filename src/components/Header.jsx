
import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import logo from '../assets/images/Header-logo.png'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">

      {/* Top Information Bar */}
      <div className="top-bar">
        <div className="top-bar-container">

          <div className="top-bar-left">
            <span className="top-info">
              <span className="top-icon">📍</span>
              Varanasi, Uttar Pradesh
            </span>

            <a href="mailto:info@vatsalyaconstruction.in" className="top-info">
              <span className="top-icon">✉</span>
              info@vatsalyaconstruction.com
            </a>
          </div>

          <div className="top-bar-right">
            <a href="tel:+919935029320" className="top-info">
              <span className="top-icon">☎</span>
              +91 99350 29320
            </a>

            <div className="header-socials">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Instagram">◎</a>
              <a href="#" aria-label="YouTube">▶</a>
              <a href="#" aria-label="LinkedIn">in</a>
            </div>
          </div>

        </div>
      </div>

      {/* Main Navigation */}
      <div className="main-header">
        <div className="header-container">

          <Link to="/" className="header-logo" onClick={closeMenu}>
            <img src={logo} alt="Vatsalya Construction" />
          </Link>

          <button
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`nav-menu ${menuOpen ? 'active' : ''}`}>

            <NavLink to="/" end onClick={closeMenu}>
              Home
            </NavLink>

            <NavLink to="/about" onClick={closeMenu}>
              About Us
            </NavLink>

            <div className="nav-dropdown">
              <NavLink to="/our-services" onClick={closeMenu}>
                Our Services <span className="dropdown-arrow">⌄</span>
              </NavLink>

              <div className="dropdown-menu">
                <Link to="/residential-construction" onClick={closeMenu}>
                  Residential Construction
                </Link>
                <Link to="/commercial-construction" onClick={closeMenu}>
                  Commercial Construction
                </Link>
                <Link to="/renovation-remodeling" onClick={closeMenu}>
                  Renovation & Remodeling
                </Link>
                <Link to="/custom-home-design" onClick={closeMenu}>
                  Custom Home Design
                </Link>
              </div>
            </div>

            <div className="nav-dropdown">
              <NavLink to="/our-projects" onClick={closeMenu}>
                Our Projects <span className="dropdown-arrow">⌄</span>
              </NavLink>

              <div className="dropdown-menu">
                <Link to="/residential-projects" onClick={closeMenu}>
                  Residential Projects
                </Link>
                <Link to="/commercial-projects" onClick={closeMenu}>
                  Commercial Projects
                </Link>
              </div>
            </div>

            <NavLink to="/why-choose-us" onClick={closeMenu}>
              Why Choose Us
            </NavLink>

            <NavLink to="/contact" onClick={closeMenu}>
              Contact Us
            </NavLink>

            <Link to="/contact" className="mobile-quote-btn" onClick={closeMenu}>
              Get Free Quote →
            </Link>

          </nav>

          <Link to="/contact" className="header-quote-btn">
            Get Free Quote <span>→</span>
          </Link>

        </div>
      </div>

    </header>
  )
}

export default Header
