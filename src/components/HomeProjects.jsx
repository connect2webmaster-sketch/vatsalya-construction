
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

import projectOne from '../assets/images/project-residential-1.jpg'
import projectTwo from '../assets/images/project-commercial-1.jpg'
import projectThree from '../assets/images/project-residential-2.jpg'
import projectFour from '../assets/images/project-residential-3.jpg'

const projects = [
  {
    image: projectOne,
    title: 'Modern Residential Project',
    location: 'Varanasi',
  },
  {
    image: projectTwo,
    title: 'Commercial Building Project',
    location: 'Varanasi',
  },
  {
    image: projectThree,
    title: 'Contemporary Home Project',
    location: 'Varanasi',
  },
  {
    image: projectFour,
    title: 'Luxury Residential Project',
    location: 'Varanasi',
  },
]

function HomeProjects() {
  const sliderRef = useRef(null)

  const scrollProjects = (direction) => {
    if (!sliderRef.current) return

    const card = sliderRef.current.querySelector('.project-gallery-card')
    const cardWidth = card ? card.offsetWidth + 22 : 300

    sliderRef.current.scrollBy({
      left: direction * cardWidth,
      behavior: 'smooth',
    })
  }

  return (
    <section className="home-projects-section" id="projects">

      <div className="home-projects-container">

        {/* Left Content */}
        <div className="home-projects-content">

          <div className="home-projects-label">
            <span></span>
            Our Projects
          </div>

          <h2>
            Our Work,
            <br />
            Our <span>Pride</span>
          </h2>

          <p>
            A glimpse of our completed projects
            across Varanasi.
          </p>

          <Link to="/projects" className="home-projects-btn">
            View All Projects
            <span>→</span>
          </Link>

        </div>

        {/* Right Project Gallery */}
        <div className="home-projects-gallery">

          <div className="project-gallery-track" ref={sliderRef}>

            {projects.map((project, index) => (
              <article className="project-gallery-card" key={index}>

                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />

                <div className="project-gallery-overlay">
                  <span>{project.location}</span>
                  <h3>{project.title}</h3>
                </div>

              </article>
            ))}

          </div>

          {/* Navigation Arrows */}
          <div className="project-gallery-arrows">

            <button
              type="button"
              aria-label="Previous projects"
              onClick={() => scrollProjects(-1)}
            >
              ‹
            </button>

            <button
              type="button"
              aria-label="Next projects"
              onClick={() => scrollProjects(1)}
            >
              ›
            </button>

          </div>

        </div>

      </div>

    </section>
  )
}

export default HomeProjects
