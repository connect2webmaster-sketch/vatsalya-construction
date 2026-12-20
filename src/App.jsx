
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import './App.css'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>

      <FloatingWhatsApp />
    </>
  )
}

export default App
