
import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import WhyChooseUs from './pages/WhyChooseUs'
import ResidentialProjects from './pages/ResidentialProjects'
import CommercialProjects from './pages/CommercialProjects'
import Contact from './pages/Contact'

import FloatingWhatsApp from './components/FloatingWhatsApp'

import './App.css'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/why-choose-us" element={<WhyChooseUs />} />
        <Route path="/residential-projects" element={<ResidentialProjects />} />
        <Route path="/commercial-projects" element={<CommercialProjects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <FloatingWhatsApp />
    </>
  )
}

export default App
