
import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

import rohitImage from '../assets/images/rohit-sharma.jpg'
import amitImage from '../assets/images/amit-verma.jpg'
import priyaImage from '../assets/images/priya-singh.jpg'

const strengths = [
  {
    icon: '◇',
    title: 'Superior Quality',
    text: 'Uncompromising quality in every project.',
  },
  {
    icon: '🤝',
    title: 'On-Time Delivery',
    text: 'We respect your time and always deliver on schedule.',
  },
  {
    icon: '⬡',
    title: 'Trusted & Reliable',
    text: 'A dependable partner for long-term success.',
  },
  {
    icon: '👥',
    title: 'Expert Team',
    text: 'Skilled professionals with years of experience.',
  },
  {
    icon: '💡',
    title: 'Innovative Solutions',
    text: 'Modern techniques for smarter construction.',
  },
  {
    icon: '🎧',
    title: 'Dedicated Support',
    text: "From planning to handover, we're always with you.",
  },
]

const achievements = [
  { icon: '⌂', number: '100+', label: 'Projects Completed' },
  { icon: '♟', number: '500+', label: 'Happy Clients' },
  { icon: '◉', number: '10+', label: 'Years of Experience' },
  { icon: '🏆', number: '98%', label: 'Client Satisfaction' },
]

const testimonials = [
  {
    quote:
      'Vatsalya Construction exceeded our expectations! Their professionalism, attention to detail and timely delivery made our dream home a reality.',
    name: 'Rohit Sharma',
    role: 'Homeowner, Varanasi',
    image: rohitImage,
  },
  {
    quote:
      'The team understood our requirements perfectly. The quality of work and their commitment throughout the project were excellent.',
    name: 'Amit Verma',
    role: 'Property Owner, Varanasi',
    image: amitImage,
  },
  {
    quote:
      'A reliable construction partner with a professional approach. We are very happy with the final result and overall experience.',
    name: 'Priya Singh',
    role: 'Homeowner, Uttar Pradesh',
    image: priyaImage,
  },
]

function WhyChooseUs() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const testimonial = testimonials[activeTestimonial]

  return (
    <>
      <Header />

      <main className="why-page">

        {/* HERO SECTION */}
        <section className="why-hero">
          <div className="why-hero-content">
            <span className="why-pill">Why Choose Us</span>

            <h1>
              Why Choose
              <br />
              Vatsalya Construction?
            </h1>

            <p>
              Your Trusted Construction Partner
              <br />
              for a Better Tomorrow.
            </p>

            <a href="/contact" className="why-orange-btn">
              Build with Confidence <span>→</span>
            </a>
          </div>
        </section>

        {/* OUR STRENGTHS */}
        <section className="why-strengths">
          <div className="why-strengths-inner">

            <div className="why-strengths-content">
              <span className="why-section-label">
                Our Strengths
              </span>

              <h2>
                Building Excellence
                <br />
                in Every Detail
              </h2>

              <p>
                At Vatsalya Construction, we go beyond construction.
                We deliver quality, innovation and reliability in every
                project, ensuring your vision is brought to life with
                precision and care.
              </p>

              <div className="why-signature">
                Your Dream. Our Commitment.
              </div>
            </div>

            <div className="why-strengths-grid">
              {strengths.map((item) => (
                <article
                  className="why-strength-card"
                  key={item.title}
                >
                  <div className="why-strength-icon">
                    {item.icon}
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section className="why-achievements">
          <div className="why-achievements-inner">

            <div className="why-achievements-intro">
              <span className="why-section-label">
                Our Achievements
              </span>

              <h2>
                A Legacy of Trust
                <br />
                and Excellence
              </h2>

              <p>
                Years of experience, hundreds of projects
                and countless satisfied clients.
              </p>
            </div>

            <div className="why-achievements-grid">
              {achievements.map((item) => (
                <div
                  className="why-achievement-item"
                  key={item.label}
                >
                  <div className="why-achievement-icon">
                    {item.icon}
                  </div>

                  <strong>{item.number}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="why-testimonials">

          <div className="why-testimonials-heading">
            <span className="why-section-label">
              What Our Clients Say
            </span>

            <h2>
              Trusted by Homeowners & Businesses
            </h2>
          </div>

          <div className="why-testimonials-inner">
            <div className="why-testimonial-card">

              <div className="why-quote-mark">“</div>

              <p className="why-testimonial-quote">
                {testimonial.quote}
              </p>

              <div className="why-client">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                />

                <div>
                  <h3>{testimonial.name}</h3>
                  <span>{testimonial.role}</span>
                </div>
              </div>

              <div className="why-testimonial-dots">
                {testimonials.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    className={
                      activeTestimonial === index ? 'active' : ''
                    }
                    onClick={() => setActiveTestimonial(index)}
                    aria-label={`Show testimonial ${index + 1}`}
                    aria-pressed={activeTestimonial === index}
                  />
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="why-bottom-cta">
          <div className="why-bottom-cta-inner">

            <div className="why-cta-house">⌂</div>

            <div className="why-cta-text">
              <h2>Ready to Work with Us?</h2>
              <p>
                Let's build something exceptional together.
              </p>
            </div>

            <a href="/contact" className="why-orange-btn">
              Get a Free Consultation <span>→</span>
            </a>

          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}

export default WhyChooseUs
