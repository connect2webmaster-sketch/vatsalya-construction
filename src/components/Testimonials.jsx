
import { useRef } from 'react'
import '../App.css'

const testimonials = [
  {
    name: 'Rohit Sharma',
    location: 'Varanasi',
    initials: 'RS',
    review: 'Excellent work and professional team. Our dream home is perfect!',
    rating: 5,
  },
  {
    name: 'Priya Singh',
    location: 'Varanasi',
    initials: 'PS',
    review: 'Highly recommended for quality and timely delivery.',
    rating: 5,
  },
  {
    name: 'Amit Kumar',
    location: 'Varanasi',
    initials: 'AK',
    review: 'Very satisfied with their work and support throughout the project.',
    rating: 5,
  },
  {
    name: 'Neha Verma',
    location: 'Varanasi',
    initials: 'NV',
    review: 'A professional approach and attention to every project detail.',
    rating: 5,
  },
]

function Testimonials() {
  const sliderRef = useRef(null)

  const scrollTestimonials = (direction) => {
    if (!sliderRef.current) return

    const card = sliderRef.current.querySelector('.testimonial-card')
    const cardWidth = card ? card.offsetWidth + 24 : 350

    sliderRef.current.scrollBy({
      left: direction * cardWidth,
      behavior: 'smooth',
    })
  }

  return (
    <section className="testimonials-section" id="testimonials">

      <div className="testimonials-container">

        {/* Heading */}
        <div className="testimonials-heading">

          <div className="testimonials-label">
            <span></span>
            What Our Clients Say
            <span></span>
          </div>

          <h2>
            Trusted by Homeowners & Businesses
          </h2>

        </div>

        {/* Testimonial Slider */}
        <div className="testimonials-slider-wrapper">

          <button
            className="testimonial-arrow testimonial-prev"
            type="button"
            aria-label="Previous testimonials"
            onClick={() => scrollTestimonials(-1)}
          >
            ‹
          </button>

          <div className="testimonials-track" ref={sliderRef}>

            {testimonials.map((item, index) => (
              <article className="testimonial-card" key={index}>

                {/* Client Avatar */}
                <div className="testimonial-avatar">
                  <span>{item.initials}</span>
                </div>

                {/* Client Details */}
                <div className="testimonial-content">

                  <h3>{item.name}</h3>

                  <span className="testimonial-location">
                    {item.location}
                  </span>

                  <p>"{item.review}"</p>

                  <div
                    className="testimonial-stars"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {'★'.repeat(item.rating)}
                  </div>

                </div>

              </article>
            ))}

          </div>

          <button
            className="testimonial-arrow testimonial-next"
            type="button"
            aria-label="Next testimonials"
            onClick={() => scrollTestimonials(1)}
          >
            ›
          </button>

        </div>

      </div>

    </section>
  )
}

export default Testimonials
