
import heroBg from '../assets/images/hero-bg.png'

function Hero() {
  return (
    <section className="hero-section">

      {/* Hero Background */}
      <div
        className="hero-banner"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="hero-overlay"></div>

        <div className="hero-container">

          <div className="hero-content">

            <div className="hero-label">
              <span></span>
              VATASLYA CONSTRUCTION
              <span></span>
            </div>

            <h1>
              Building Dreams
              <br />
              <span>in Varanasi</span>
            </h1>

            <p>
              From modern homes to commercial spaces,
              <br className="desktop-break" />
              we build with quality, trust and innovation.
            </p>

            <div className="hero-buttons">

              <a href="#projects" className="hero-primary-btn">
                Explore Our Projects <span>→</span>
              </a>

              <a href="#about" className="hero-secondary-btn">
                <span className="play-icon">▶</span>
                Watch Our Story
              </a>

            </div>

          </div>

        </div>
      </div>

      {/* Features Strip */}
      <div className="hero-features-wrapper">
        <div className="hero-features">

          <div className="hero-feature">
            <span className="feature-icon">⌂</span>
            <div>
              <h3>Premium Quality</h3>
              <p>Construction</p>
            </div>
          </div>

          <div className="feature-divider"></div>

          <div className="hero-feature">
            <span className="feature-icon">🤝</span>
            <div>
              <h3>On-Time Delivery</h3>
            </div>
          </div>

          <div className="feature-divider"></div>

          <div className="hero-feature">
            <span className="feature-icon">◆</span>
            <div>
              <h3>Transparent Pricing</h3>
            </div>
          </div>

          <div className="feature-divider"></div>

          <div className="hero-feature">
            <span className="feature-icon">♧</span>
            <div>
              <h3>Dedicated Support</h3>
            </div>
          </div>

        </div>
      </div>

    </section>
  )
}

export default Hero
