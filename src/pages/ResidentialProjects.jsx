
import Header from '../components/Header'
import Footer from '../components/Footer'

import residentialHero from '../assets/images/residential-hero.jpg'
import residentialAbout from '../assets/images/residential-about.jpg'

import projectOne from '../assets/images/residential-project-1.jpg'
import projectTwo from '../assets/images/residential-project-2.jpg'
import projectThree from '../assets/images/residential-project-3.jpg'
import projectFour from '../assets/images/residential-project-4.jpg'
import projectFive from '../assets/images/residential-project-5.jpg'
import projectSix from '../assets/images/residential-project-6.jpg'

import projectHighlights from '../assets/images/projects-highlights-bg.png'
import projectCta from '../assets/images/projects-cta-bg.jpg'

const projects = [
  {
    image: projectOne,
    title: 'Modern Villa',
    location: 'Varanasi',
  },
  {
    image: projectTwo,
    title: 'Luxury Home',
    location: 'Varanasi',
  },
  {
    image: projectThree,
    title: 'Family Residence',
    location: 'Varanasi',
  },
  {
    image: projectFour,
    title: 'Independent House',
    location: 'Varanasi',
  },
  {
    image: projectFive,
    title: 'Bungalow Project',
    location: 'Varanasi',
  },
  {
    image: projectSix,
    title: 'Premium Villa',
    location: 'Varanasi',
  },
]

const projectFeatures = [
  { icon: '⌂', title: 'Modern Designs' },
  { icon: '◇', title: 'Premium Quality' },
  { icon: '🤝', title: 'On-Time Delivery' },
  { icon: '⬡', title: 'Customer Satisfaction' },
]

const highlights = [
  {
    icon: '⌂',
    number: '100+',
    label: 'Happy Families',
  },
  {
    icon: '▦',
    number: '50+',
    label: 'Residential Projects',
  },
  {
    icon: '✥',
    number: '10+ Years',
    label: 'of Experience',
  },
]

function ResidentialProjects() {
  return (
    <>
      <Header />

      <main className="residential-page">

        {/* HERO SECTION */}
        <section
          className="residential-hero"
          style={{ backgroundImage: `url(${residentialHero})` }}
        >
          <div className="residential-hero-overlay">
            <div className="residential-container">
              <div className="residential-hero-content">
                <span className="residential-pill">
                  Our Projects
                </span>

                <h1>
                  Residential
                  <br />
                  Projects
                </h1>

                <h2>Beautiful homes. Lasting quality.</h2>

                <p>
                  Explore our completed residential projects
                  <br />
                  that reflect our commitment to excellence.
                </p>

                <a
                  href="#residential-gallery"
                  className="residential-orange-btn"
                >
                  View Our Projects <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT RESIDENTIAL PROJECTS */}
        <section className="residential-about-section">
          <div className="residential-container residential-about-grid">

            <div className="residential-about-image">
              <img
                src={residentialAbout}
                alt="Residential construction project by Vatsalya Construction"
              />
            </div>

            <div className="residential-about-content">
              <div className="residential-about-heading">
                <span />
                About Our Residential Projects
                <span />
              </div>

              <h2>
                Crafting Dream Homes
                <br />
                with Precision
              </h2>

              <p>
                From modern villas to elegant family homes, our
                residential projects showcase superior craftsmanship,
                innovative design and attention to detail. We build
                spaces where you can live, grow and create lasting
                memories.
              </p>
            </div>

            <div className="residential-feature-list">
              {projectFeatures.map((feature) => (
                <div
                  className="residential-feature"
                  key={feature.title}
                >
                  <div className="residential-feature-icon">
                    {feature.icon}
                  </div>

                  <h3>{feature.title}</h3>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* PROJECT GALLERY */}
        <section
          className="residential-gallery-section"
          id="residential-gallery"
        >
          <div className="residential-container">

            <div className="residential-gallery-heading">
              <span>Our Residential Projects</span>
              <h2>A Showcase of Our Work</h2>
            </div>

            <div className="residential-project-grid">
              {projects.map((project, index) => (
                <article
                  className="residential-project-card"
                  key={project.title}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} - Residential construction`}
                    loading={index > 2 ? 'lazy' : 'eager'}
                  />

                  <div className="residential-project-caption">
                    <span className="residential-location-icon">
                      <span>⌖</span>
                    </span>

                    <h3>
                      {project.title} – {project.location}
                    </h3>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* PROJECT HIGHLIGHTS */}
        <section
          className="residential-highlights"
          style={{ backgroundImage: `url(${projectHighlights})` }}
        >
          <div className="residential-highlights-overlay">
            <div className="residential-container residential-highlights-inner">

              <div className="residential-highlights-title">
                <h2>
                  Our Project
                  <br />
                  Highlights
                </h2>
              </div>

              {highlights.map((item) => (
                <div
                  className="residential-highlight-item"
                  key={item.label}
                >
                  <div className="residential-highlight-icon">
                    {item.icon}
                  </div>

                  <strong>{item.number}</strong>
                  <span>{item.label}</span>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section
          className="residential-cta"
          style={{ backgroundImage: `url(${projectCta})` }}
        >
          <div className="residential-cta-overlay">
            <div className="residential-container residential-cta-inner">

              <div className="residential-cta-text">
                <span>
                  Ready to Build Your Dream Home?
                </span>

                <h2>
                  Let's Bring Your Vision to Life
                </h2>
              </div>

              <a
                href="/contact"
                className="residential-orange-btn"
              >
                Contact Us Today <span>→</span>
              </a>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}

export default ResidentialProjects
