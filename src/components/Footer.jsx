
import { Link } from 'react-router-dom'
import '../App.css'

function Footer() {
  return (
    <footer className="main-footer">

      <div className="footer-blueprint"></div>

      <div className="footer-container">

        {/* Company Information */}
        <div className="footer-column footer-about">

          <Link to="/" className="footer-brand">
            <span className="footer-brand-icon">V</span>
            <span>
              <strong>VATSALYA</strong>
              <small>CONSTRUCTION</small>
            </span>
          </Link>

          <p>
            Building your vision with thoughtful planning,
            quality craftsmanship and a commitment to
            creating spaces that last.
          </p>

          <div className="footer-social-links">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">◎</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
          </div>

        </div>

        {/* Quick Links */}
        <div className="footer-column">

          <h3>Quick Links</h3>
          <span className="footer-heading-line"></span>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#projects">Our Projects</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
          </ul>

        </div>

        {/* Services */}
        <div className="footer-column">

          <h3>Our Services</h3>
          <span className="footer-heading-line"></span>

          <ul>
            <li><a href="#services">Residential Construction</a></li>
            <li><a href="#services">Commercial Construction</a></li>
            <li><a href="#services">Renovation & Remodeling</a></li>
            <li><a href="#services">Custom Home Design</a></li>
          </ul>

        </div>

        {/* Contact Information */}
        <div className="footer-column footer-contact">

          <h3>Get In Touch</h3>
          <span className="footer-heading-line"></span>

          <div className="footer-contact-item">
            <span className="footer-contact-icon">⌖</span>
            <p>Varanasi, Uttar Pradesh, India</p>
          </div>

          <div className="footer-contact-item">
            <span className="footer-contact-icon">☎</span>
            <a href="tel:+919935029320">+91 99350 29320</a>
          </div>

          <div className="footer-contact-item">
            <span className="footer-contact-icon">✉</span>
            <a href="mailto:info@vatsalyaconstruction.com">
              Email Us
            </a>
          </div>

          <Link to="/contact-us" className="footer-contact-button">
            Contact Us <span>→</span>
          </Link>

        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">

          <p>
            © {new Date().getFullYear()} Vatsalya Construction.
            All Rights Reserved.
          </p>

          <div className="footer-bottom-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <a href="#top">Back to Top ↑</a>
          </div>

        </div>

        {/* Website Credit */}
        <div className="footer-credit">
          Digital Presence By -{' '}
          <a
            href="https://clickiconic.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            ClickIconic Web Consultant
          </a>
        </div>

      </div>

    </footer>
  )
}

export default Footer
