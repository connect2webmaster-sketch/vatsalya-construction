
import '../App.css'
import workerImage from '../assets/images/why-choose-worker.png'

const features = [
  {
    icon: '◇',
    title: 'Superior',
    subtitle: 'Quality',
  },
  {
    icon: '♟',
    title: 'Skilled',
    subtitle: 'Professionals',
  },
  {
    icon: '◷',
    title: 'On-Time',
    subtitle: 'Delivery',
  },
  {
    icon: '⇄',
    title: 'Transparent',
    subtitle: 'Process',
  },
  {
    icon: '◉',
    title: 'Dedicated',
    subtitle: 'Support',
  },
]

function WhyChooseUs() {
  return (
    <section className="why-choose-us-section">

      <div className="why-choose-blueprint"></div>

      <div className="why-choose-container">

        {/* Left Content */}
        <div className="why-choose-content">

          <div className="why-choose-label">
            <span></span>
            Why Choose Us
            <span></span>
          </div>

          <h2>
            Why Choose Vatsalya
            <br />
            Construction?
          </h2>

          <p>
            Because your trust inspires us to build better.
          </p>

        </div>

        {/* Construction Professional */}
        <div className="why-choose-worker">
          <img
            src={workerImage}
            alt="Construction professional wearing safety helmet"
          />
        </div>

        {/* Features */}
        <div className="why-choose-features">

          {features.map((feature, index) => (
            <div className="why-choose-feature" key={index}>

              <div className="why-choose-feature-icon">
                {feature.icon}
              </div>

              <h3>
                {feature.title}
                <br />
                {feature.subtitle}
              </h3>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default WhyChooseUs
