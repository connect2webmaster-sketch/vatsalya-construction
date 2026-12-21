
import Header from '../components/Header'
import Footer from '../components/Footer'

import commercialHero from '../assets/images/commercial-hero.png'
import commercialAbout from '../assets/images/commercial-about.png'

import commercialProject1 from '../assets/images/commercial-project-1.jpg'
import commercialProject2 from '../assets/images/commercial-project-2.jpg'
import commercialProject3 from '../assets/images/commercial-project-3.jpg'
import commercialProject4 from '../assets/images/commercial-project-4.jpg'
import commercialProject5 from '../assets/images/commercial-project-5.jpg'
import commercialProject6 from '../assets/images/commercial-project-6.jpg'

import commercialWhyBg from '../assets/images/projects-highlights-bg.png'
import commercialCtaBg from '../assets/images/projects-cta-bg.jpg'

const commercialProjects = [
  {
    image: commercialProject1,
    title: 'Corporate Office',
    location: 'Varanasi',
  },
  {
    image: commercialProject2,
    title: 'Retail Mall',
    location: 'Varanasi',
  },
  {
    image: commercialProject3,
    title: 'Industrial Facility',
    location: 'Varanasi',
  },
  {
    image: commercialProject4,
    title: 'Business Complex',
    location: 'Varanasi',
  },
  {
    image: commercialProject5,
    title: 'Commercial Plaza',
    location: 'Varanasi',
  },
  {
    image: commercialProject6,
    title: 'Mixed-Use Development',
    location: 'Varanasi',
  },
]

const commercialFeatures = [
  { icon: '▦', title: 'Innovative Designs' },
  { icon: '◇', title: 'Premium Quality' },
  { icon: '◷', title: 'On-Time Delivery' },
  { icon: '🤝', title: 'Trusted Partner' },
]

const reasons = [
  { icon: '◇', title: 'Superior', secondLine: 'Quality' },
  { icon: '♟', title: 'Experienced', secondLine: 'Team' },
  { icon: '⬡', title: 'Transparent', secondLine: 'Pricing' },
  { icon: '🤝', title: 'Commitment', secondLine: 'to Excellence' },
]

const workingSteps = [
  {
    number: '1.',
    icon: '☏',
    title: 'Consultation',
    description: 'Share Your Requirements',
  },
  {
    number: '2.',
    icon: '▤',
    title: 'Planning',
    description: 'Design & Plan',
  },
  {
    number: '3.',
    icon: '♜',
    title: 'Construction',
    description: 'Build with Precision',
  },
  {
    number: '4.',
    icon: '✓',
    title: 'Handover',
    description: 'Your Business Space',
  },
]

function CommercialProjects() {
  return (
    <>
      <Header />

      <main className="commercial-page">

        {/* HERO SECTION */}
        <section
          className="commercial-hero"
          style={{ backgroundImage: `url(${commercialHero})` }}
        >
          <div className="commercial-hero-overlay">
            <div className="commercial-container">
              <div className="commercial-hero-content">
                <span className="commercial-pill">
                  Our Projects
                </span>

                <h1>
                  Commercial
                  <br />
                  Projects
                </h1>

                <h2>Modern Spaces. Stronger Business.</h2>

                <p>
                  Explore our completed commercial projects
                  <br />
                  that combine innovation, functionality and style.
                </p>

                <a
                  href="#commercial-gallery"
                  className="commercial-orange-btn"
                >
                  View Our Commercial Projects <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT COMMERCIAL PROJECTS */}
        <section className="commercial-about-section">
          <div className="commercial-container commercial-about-grid">

            <div className="commercial-about-image">
              <img
                src={commercialAbout}
                alt="Commercial building by Vatsalya Construction"
              />
            </div>

            <div className="commercial-about-content">
              <div className="commercial-about-label">
                <span />
                About Our Commercial Projects
                <span />
              </div>

              <h2>
                Building Business
                <br />
                Spaces for a Better Tomorrow
              </h2>

              <p>
                From corporate offices to retail spaces, our commercial
                projects are designed to enhance productivity, improve
                customer experience and add lasting value. We combine
                thoughtful planning, quality construction and functional
                design to create spaces that work for your business.
              </p>
            </div>

            <div className="commercial-feature-list">
              {commercialFeatures.map((feature) => (
                <div className="commercial-feature" key={feature.title}>
                  <div className="commercial-feature-icon">
                    {feature.icon}
                  </div>

                  <h3>{feature.title}</h3>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* COMMERCIAL PROJECT GALLERY */}
        <section
          className="commercial-gallery-section"
          id="commercial-gallery"
        >
          <div className="commercial-container">

            <div className="commercial-gallery-heading">
              <span>Our Commercial Projects</span>
              <h2>Spaces We've Built with Excellence</h2>
            </div>

            <div className="commercial-project-grid">
              {commercialProjects.map((project, index) => (
                <article
                  className="commercial-project-card"
                  key={project.title}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} commercial construction`}
                    loading={index > 2 ? 'lazy' : 'eager'}
                  />

                  <div className="commercial-project-caption">
                    <span className="commercial-location-icon">⌖</span>
                    <h3>
                      {project.title} – {project.location}
                    </h3>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section
          className="commercial-why-section"
          style={{ backgroundImage: `url(${commercialWhyBg})` }}
        >
          <div className="commercial-why-overlay">
            <div className="commercial-container">

              <div className="commercial-why-heading">
                <span>Why Choose Vatsalya Construction</span>
                <h2>
                  Your Trusted Partner for Commercial Projects
                </h2>
              </div>

              <div className="commercial-reasons-grid">
                {reasons.map((reason) => (
                  <div className="commercial-reason" key={reason.title}>
                    <div className="commercial-reason-icon">
                      {reason.icon}
                    </div>

                    <h3>
                      {reason.title}
                      <br />
                      {reason.secondLine}
                    </h3>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* WORKING PROCESS + CTA */}
        <section className="commercial-process-section">
          <div className="commercial-container commercial-process-layout">

            <div className="commercial-process">
              <div className="commercial-process-heading">
                <span>Our Working Process</span>
                <h2>From Concept to Completion</h2>
              </div>

              <div className="commercial-steps">
                {workingSteps.map((step, index) => (
                  <div className="commercial-step-wrap" key={step.title}>
                    <div className="commercial-step">
                      <div
                        className={`commercial-step-icon ${
                          index === 3 ? 'last-step' : ''
                        }`}
                      >
                        {step.icon}
                      </div>

                      <h3>
                        {step.number} {step.title}
                      </h3>

                      <p>{step.description}</p>
                    </div>

                    {index !== workingSteps.length - 1 && (
                      <div className="commercial-step-arrow">→</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div
              className="commercial-business-cta"
              style={{ backgroundImage: `url(${commercialCtaBg})` }}
            >
              <div className="commercial-business-cta-overlay">
                <h2>
                  Let's Build Your
                  <br />
                  Business Space Together
                </h2>

                <p>
                  Get in touch today for a free consultation
                  and quote.
                </p>

                <a
                  href="/contact"
                  className="commercial-orange-btn"
                >
                  Contact Us Now <span>→</span>
                </a>
              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}

export default CommercialProjects
