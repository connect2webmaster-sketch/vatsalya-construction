import { Link } from 'react-router-dom'
import '../App.css'

import varanasiImage from '../assets/images/about-varanasi-ghats.jpg'

const highlights = [
  {
    icon: '⌂',
    title: 'Quality Construction',
  },
  {
    icon: '♟',
    title: 'Experienced Team',
  },
  {
    icon: '✓',
    title: 'Timely Delivery',
  },
  {
    icon: '♧',
    title: 'Customer Satisfaction',
  },
]

function AboutIntro() {
  return (
    <section className="about-intro-section">

      <div className="about-intro-container">

        {/* Left Image */}
        <div className="about-intro-image">
          <img
            src={varanasiImage}
            alt="Beautiful view of Varanasi Ghats"
          />
          <div className="about-image-corner"></div>
        </div>

        {/* Center Content */}
        <div className="about-intro-content">

          <div className="about-intro-label">
            <span></span>
            About Vatsalya Construction
            <span></span>
          </div>

          <h2>
            Your Trusted Construction
            <br />
            Partner in <span>Varanasi</span>
          </h2>

          <p>
            Vatsalya Construction is a leading construction company in
            Varanasi, specializing in residential and commercial projects.
            We are committed to delivering superior quality, innovative
            designs and timely completion.
          </p>

          <Link to="/about" className="about-intro-btn">
            Know More About Us
            <span>→</span>
          </Link>

        </div>

        {/* Right Highlights */}
        <div className="about-intro-highlights">

          {highlights.map((item, index) => (
            <div className="about-highlight-item" key={index}>

              <div className="about-highlight-icon">
                <span>{item.icon}</span>
              </div>

              <h3>{item.title}</h3>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default AboutIntro