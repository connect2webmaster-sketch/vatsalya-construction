
import Header from '../components/Header'
import Hero from '../components/Hero'
import AboutIntro from '../components/AboutIntro'
import HomeServices from '../components/HomeServices'
import HomeProjects from '../components/HomeProjects'
import WhyChooseUs from '../components/WhyChooseUs'
import Testimonials from '../components/Testimonials'
import ContactCTA from '../components/ContactCTA'
import Footer from '../components/Footer'

function Home() {
  return (
    <div className="website" id="top">
      <Header />

      <main>
        <Hero />
        <AboutIntro />
        <HomeServices />
        <HomeProjects />
        <WhyChooseUs />
        <Testimonials />
        <ContactCTA />
      </main>

      <Footer />
    </div>
  )
}

export default Home
