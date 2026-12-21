
import React from 'react'

import Header from '../components/Header'
import Footer from '../components/Footer'

import aboutHero from '../assets/images/about-hero.png'
import aboutStory from '../assets/images/about-story.png'
import aboutWhy from '../assets/images/about-why.png'

const services = [
  'Residential Construction',
  'Commercial Construction',
  'Renovation & Remodeling',
  'Custom Home Design',
]

const reasons = [
  {
    icon: '◇',
    title: <>Superior<br />Quality</>,
    text: 'Careful workmanship and quality materials at every stage.',
  },
  {
    icon: '♟',
    title: <>Skilled<br />Professionals</>,
    text: 'An experienced team focused on dependable execution.',
  },
  {
    icon: '✓',
    title: <>Transparent<br />Process</>,
    text: 'Clear communication, planning and project updates.',
  },
  {
    icon: '↗',
    title: <>Dedicated<br />Support</>,
    text: 'Support and guidance from the first meeting to handover.',
  },
]

const steps = [
  {
    icon: '☏',
    title: '1. Consultation',
    text: 'Share your ideas\nwith us.',
  },
  {
    icon: '▣',
    title: '2. Planning',
    text: 'Get a detailed\nproject plan.',
  },
  {
    icon: '♧',
    title: '3. Construction',
    text: 'We bring your vision\nto life.',
  },
  {
    icon: '✓',
    title: '4. Handover',
    text: 'Enjoy your dream\nspace.',
  },
]

function SectionLabel({ children }) {
  return (
    <div className="about-section-label">
      <span />
      {children}
    </div>
  )
}

/* =====================================
   ABOUT HERO
===================================== */

function AboutHero() {
  return (
    <section
      className="about-hero"
      style={{ backgroundImage: `url(${aboutHero})` }}
    >
      <div className="about-hero__shade" />

      <div className="about-hero__inner">
        <div className="about-hero__content">
          <SectionLabel>About Us</SectionLabel>

          <h1>
            Building Trust,
            <br />
            Creating Landmarks
          </h1>

          <p>
            With a passion for quality and a commitment to excellence,
            Vatsalya Construction is your trusted partner in turning
            ideas into reality.
          </p>
        </div>
      </div>

      <div className="about-hero__curve" />
    </section>
  )
}

/* =====================================
   OUR STORY
===================================== */

function StorySection() {
  return (
    <section className="about-story">

      <div className="about-story__image">
        <img
          src={aboutStory}
          alt="A building under construction at Vatsalya Construction"
        />
      </div>

      <div className="about-story__content">
        <SectionLabel>Our Story</SectionLabel>

        <h2>About Vatsalya Construction</h2>

        <p>
          Vatsalya Construction is a premier construction and real estate
          development company based in Varanasi. We specialize in
          residential, commercial and renovation projects, delivering
          exceptional quality, innovative designs and lasting value.
        </p>

        <p>
          Our journey is driven by a simple belief – to build better
          spaces for a better tomorrow.
        </p>

        <a className="about-pill-btn" href="/contact">
          Learn More <span>→</span>
        </a>
      </div>

    </section>
  )
}

/* =====================================
   MISSION & VISION
===================================== */

function MissionVision() {
  return (
    <section className="about-mission-vision">

      <article className="about-value-card about-value-card--mission">
        <div className="about-value-card__icon" aria-hidden="true">
          ◎
        </div>

        <div className="about-value-card__copy">
          <h3>Our Mission</h3>

          <p>
            To deliver high-quality construction solutions with
            integrity, innovation and customer focus.
          </p>
        </div>

        <span className="about-value-card__watermark" aria-hidden="true">
          ⌂
        </span>
      </article>

      <article className="about-value-card about-value-card--vision">
        <div className="about-value-card__icon" aria-hidden="true">
          ◉
        </div>

        <div className="about-value-card__copy">
          <h3>Our Vision</h3>

          <p>
            To be the most trusted construction brand in India,
            known for excellence and reliability.
          </p>
        </div>

        <span className="about-value-card__watermark" aria-hidden="true">
          ⌂
        </span>
      </article>

    </section>
  )
}

/* =====================================
   WHY VATASLYA
===================================== */

function WhyVatsalya() {
  return (
    <section className="about-why">

      <div className="about-why__main">

        <div className="about-why__heading">
          <SectionLabel>Why</SectionLabel>

          <h2>Why Vatsalya?</h2>

          <p>Because your dream deserves the best.</p>
        </div>

        <div className="about-reasons">
          {reasons.map((reason, index) => (
            <article className="about-reason" key={index}>

              <span className="about-reason__icon" aria-hidden="true">
                {reason.icon}
              </span>

              <h3>{reason.title}</h3>

            </article>
          ))}
        </div>

      </div>

      <div className="about-why__photo">
        <img
          src={aboutWhy}
          alt="Modern commercial building completed by a construction team"
        />
      </div>

    </section>
  )
}

/* =====================================
   WORKING APPROACH
===================================== */

function WorkingApproach() {
  return (
    <section className="about-approach">

      <div className="about-approach__heading">
        <SectionLabel>Our Working Approach</SectionLabel>

        <h2>A Simple &amp; Transparent Process</h2>
      </div>

      <div className="about-approach__body">

        <div className="about-steps">

          {steps.map((step, index) => (
            <React.Fragment key={step.title}>

              <article className="about-step">

                <span className="about-step__icon" aria-hidden="true">
                  {step.icon}
                </span>

                <h3>{step.title}</h3>

                <p>{step.text}</p>

              </article>

              {index !== steps.length - 1 && (
                <span className="about-step__arrow" aria-hidden="true">
                  →
                </span>
              )}

            </React.Fragment>
          ))}

        </div>

        <div className="about-approach__message">
          <h3>
            Let’s Build
            <br />
            A Better Tomorrow
            <br />
            Together
          </h3>

          <span />
        </div>

      </div>

    </section>
  )
}

/* =====================================
   CONTACT STRIP
===================================== */

function ContactStrip() {
  return (
    <section className="about-contact-strip">

      <div className="about-contact-strip__inner">

        <span className="about-contact-strip__icon" aria-hidden="true">
          ✉
        </span>

        <div>
          <h2>Ready to Start Your Project?</h2>

          <p>
            Get in touch with our team for a free consultation.
          </p>
        </div>

        <a className="about-pill-btn" href="/contact">
          Contact Us Now <span>→</span>
        </a>

      </div>

    </section>
  )
}

/* =====================================
   ABOUT PAGE
===================================== */

export default function About() {
  return (
    <div className="vatsalya-about-page" id="top">

      {/* Shared Website Header */}
      <Header />

      <main>
        <AboutHero />

        <StorySection />

        <MissionVision />

        <WhyVatsalya />

        <WorkingApproach />

        <ContactStrip />
      </main>

      {/* Shared Website Footer */}
      <Footer />

    </div>
  )
}
