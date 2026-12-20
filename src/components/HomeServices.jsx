
import { Link } from 'react-router-dom'
import '../App.css'

import residentialImage from '../assets/images/service-residential.jpg'
import commercialImage from '../assets/images/service-commercial.jpg'
import renovationImage from '../assets/images/service-renovation.jpg'
import customHomeImage from '../assets/images/service-custom-home.jpg'

const services = [
  {
    number: '01',
    icon: '⌂',
    title: 'Residential Construction',
    description: 'Build your dream home with thoughtful planning, quality materials and expert craftsmanship.',
    image: residentialImage,
    link: '/services/residential-construction',
  },
  {
    number: '02',
    icon: '▦',
    title: 'Commercial Construction',
    description: 'Create functional and impressive commercial spaces designed around your business needs.',
    image: commercialImage,
    link: '/services/commercial-construction',
  },
  {
    number: '03',
    icon: '⚒',
    title: 'Renovation & Remodeling',
    description: 'Transform existing spaces with modern upgrades, refined details and practical solutions.',
    image: renovationImage,
    link: '/services/renovation-remodeling',
  },
  {
    number: '04',
    icon: '⌂',
    title: 'Custom Home Design',
    description: 'Turn your ideas into a thoughtfully designed home that reflects your vision and lifestyle.',
    image: customHomeImage,
    link: '/services/custom-home-design',
  },
]

function HomeServices() {
  return (
    <section className="home-services-section">

      <div className="home-services-container">

        {/* Section Heading */}
        <div className="home-services-heading">

          <div className="home-services-label">
            <span></span>
            Our Services
            <span></span>
          </div>

          <h2>
            Comprehensive Construction
            <span> Solutions</span>
          </h2>

          <p>
            From building your dream home to transforming existing spaces,
            we bring your construction vision to life.
          </p>

        </div>

        {/* Services Grid */}
        <div className="home-services-grid">

          {services.map((service) => (
            <article className="home-service-card" key={service.number}>

              <div className="home-service-image">
                <img src={service.image} alt={service.title} />

                <span className="home-service-number">
                  {service.number}
                </span>

                <div className="home-service-icon">
                  {service.icon}
                </div>
              </div>

              <div className="home-service-content">

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <Link
                  to={service.link}
                  className="home-service-link"
                >
                  Explore Service <span>↗</span>
                </Link>

              </div>

            </article>
          ))}

        </div>

        {/* Bottom Note */}
        <div className="home-services-bottom">
          <span></span>
          <p>Thoughtfully planned. Expertly built. Made to last.</p>
          <span></span>
        </div>

      </div>

    </section>
  )
}

export default HomeServices
