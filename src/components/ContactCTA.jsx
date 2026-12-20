
import { Link } from 'react-router-dom'
import '../App.css'

function ContactCTA() {
  return (
    <section className="contact-cta-section">

      <div className="contact-cta-container">

        {/* Home Icon */}
        <div className="contact-cta-home">
          <span>⌂</span>
        </div>

        {/* CTA Content */}
        <div className="contact-cta-content">
          <h2>Let's Build Something Great Together</h2>
          <p>
            Contact us today for a free consultation and quote.
          </p>
        </div>

        {/* Contact Button */}
        <Link to="/contact-us" className="contact-cta-button">
          Contact Us Now
          <span>→</span>
        </Link>

        {/* Phone Number */}
        <a href="tel:+919935029320" className="contact-cta-phone">
          <span className="contact-cta-phone-icon">☎</span>
          <span>+91 99350 29320</span>
        </a>

      </div>

    </section>
  )
}

export default ContactCTA
