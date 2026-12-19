
import '../App.css'
import heroBg from '../assets/images/hero-bg.png'

function Hero() {
  return (
    <section
      className="hero-section"
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >

      <div className="hero-container">

        <div className="hero-content">

          <span className="hero-eyebrow">
            Vatsalya Construction
          </span>

          <div className="hero-eyebrow-line"></div>

          <h1>
            Turning Your Dreams
            <br />
            Into <span>Reality</span>
          </h1>

          <p className="hero-description">
            Quality Construction&nbsp; | &nbsp;Modern Design&nbsp; | &nbsp;Long-Lasting Value
          </p>

          <div className="hero-actions">

            <a href="/projects" className="hero-primary-btn">
              Explore Our Work <span>→</span>
            </a>

          </div>

        </div>

      </div>

      {/* Bottom curved design */}

      <div className="hero-bottom-curves" aria-hidden="true">

        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >

          {/* Orange sweeping curve */}

          <path
            d="M0 0 C145 85 300 125 490 140 C555 145 610 145 660 145 L660 160 L0 160 Z"
            fill="#F4770B"
          />

          {/* Navy blue curve */}

          <path
            d="M0 42 C135 115 275 145 440 155 L440 160 L0 160 Z"
            fill="#073A70"
          />

          {/* White flowing bottom wave */}

          <path
            d="M490 140 C720 153 950 145 1130 120 C1250 103 1350 100 1440 105 L1440 160 L490 160 Z"
            fill="#FFFFFF"
          />

        </svg>

      </div>

    </section>
  )
}

export default Hero
