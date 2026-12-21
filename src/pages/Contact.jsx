
import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const subject = encodeURIComponent(
      `New Enquiry from ${formData.name}`
    )

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Service: ${formData.service}\n\n` +
      `Message:\n${formData.message}`
    )

    window.location.href =
      `mailto:info@vatsalyaconstruction.com?subject=${subject}&body=${body}`
  }

  const contactDetails = [
    {
      icon: '☎',
      title: 'Phone Number',
      value: '+91 99350 29320',
      note: 'Mon – Sat: 9 AM – 7 PM',
      link: 'tel:+919935029320',
    },
    {
      icon: '✉',
      title: 'Email Us',
      value: 'info@vatsalyaconstruction.com',
      note: "We'll reply within 24 hours",
      link: 'mailto:info@vatsalyaconstruction.com',
    },
    {
      icon: '⌖',
      title: 'Our Location',
      value: 'Varanasi, Uttar Pradesh, India',
      note: 'Explore on Map →',
      link: 'https://www.google.com/maps/search/?api=1&query=Vatsalya+Construction+Varanasi',
    },
    {
      icon: '◷',
      title: 'Business Hours',
      value: 'Mon – Sat: 9 AM – 7 PM',
      note: 'Sunday: Closed',
      link: null,
    },
  ]

  const benefits = [
    'Free Consultation',
    'Custom Solutions',
    'Competitive Pricing',
    'Expert Guidance',
  ]

  return (
    <>
      <Header />

      <main className="contact-page">

        {/* HERO SECTION */}
        <section className="contact-hero">
          <div className="contact-hero-overlay">
            <div className="contact-container">
              <div className="contact-hero-content">
                <span className="contact-pill">Contact Us</span>

                <h1>
                  Get in Touch
                  <br />
                  with Us
                </h1>

                <p>
                  Have a project in mind? We'd love to hear from you.
                  <br />
                  Our team is here to help you build your dream.
                </p>

                <a
                  href="tel:+919935029320"
                  className="contact-orange-btn"
                >
                  <span>☎</span> Call Us Now <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT INFORMATION BAR */}
        <section className="contact-info-section">
          <div className="contact-container">
            <div className="contact-info-bar">
              {contactDetails.map((item, index) => (
                <div className="contact-info-item" key={item.title}>
                  <div className="contact-info-icon">
                    {item.icon}
                  </div>

                  <div className="contact-info-text">
                    <h3>{item.title}</h3>

                    {item.link ? (
                      <a
                        href={item.link}
                        target={
                          item.link.startsWith('https') ? '_blank' : undefined
                        }
                        rel={
                          item.link.startsWith('https')
                            ? 'noreferrer'
                            : undefined
                        }
                      >
                        {item.value}
                      </a>
                    ) : (
                      <strong>{item.value}</strong>
                    )}

                    {item.link && item.link.startsWith('https') ? (
                      <a
                        className="contact-info-note"
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {item.note}
                      </a>
                    ) : (
                      <span className="contact-info-note">
                        {item.note}
                      </span>
                    )}
                  </div>

                  {index !== contactDetails.length - 1 && (
                    <span className="contact-info-divider" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MESSAGE AND ENQUIRY FORM */}
        <section className="contact-message-section">
          <div className="contact-container contact-message-grid">

            <div className="contact-message-content">
              <span className="contact-section-label">
                Send Us a Message
              </span>

              <h2>
                Let's Discuss Your
                <br />
                Next Project
              </h2>

              <p>
                Fill out the form and our team will get back to
                you shortly with the right solutions for your
                construction needs.
              </p>

              <ul className="contact-benefits">
                {benefits.map((benefit) => (
                  <li key={benefit}>
                    <span>✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="contact-city-art" aria-hidden="true">
                <div className="contact-city-skyline">
                  <span className="building building-one" />
                  <span className="building building-two" />
                  <span className="building building-three" />
                  <span className="building building-four" />
                  <span className="building building-five" />
                  <span className="building building-six" />
                  <span className="city-crane">⚒</span>
                </div>
              </div>
            </div>

            <div className="contact-form-card">
              <div className="contact-form-heading">
                <span>✉</span>
                Quick Enquiry
              </div>

              <form
                className="contact-form"
                onSubmit={handleSubmit}
              >
                <div className="contact-form-row">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email *"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-form-row">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Your Phone *"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Service *</option>
                    <option value="Residential Construction">
                      Residential Construction
                    </option>
                    <option value="Commercial Construction">
                      Commercial Construction
                    </option>
                    <option value="Renovation & Remodeling">
                      Renovation & Remodeling
                    </option>
                    <option value="Custom Home Design">
                      Custom Home Design
                    </option>
                    <option value="Other">
                      Other
                    </option>
                  </select>
                </div>

                <textarea
                  name="message"
                  placeholder="Your Message *"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />

                <button
                  type="submit"
                  className="contact-submit-btn"
                >
                  <span>➤</span>
                  Send Message
                  <span>→</span>
                </button>

                <p className="contact-form-note">
                  Your details will only be used to respond to your enquiry.
                </p>
              </form>
            </div>

          </div>
        </section>

        {/* OFFICE LOCATION */}
        <section className="contact-office-section">
          <div className="contact-container contact-office-grid">

            <div className="contact-map">
              <iframe
                title="Vatsalya Construction Location - Varanasi"
                src="https://maps.google.com/maps?q=Vatsalya%20Construction%20Varanasi&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="contact-office-content">
              <div className="contact-office-decoration">
                V
              </div>

              <span className="contact-office-label">
                Visit Our Office
              </span>

              <h2>We're Here to Help</h2>

              <p>
                Drop by our office in Varanasi or give us a call.
                We'd be happy to meet you and discuss your project.
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Vatsalya+Construction+Varanasi"
                target="_blank"
                rel="noreferrer"
                className="contact-orange-btn"
              >
                <span>⌖</span>
                Get Directions
                <span>→</span>
              </a>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}

export default Contact
