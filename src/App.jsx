import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Portfolio from './components/Portfolio'
import About from './components/About'
import Contact from './components/Contact'
import './index.css'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'portfolio', 'about', 'contact']
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(id)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      <Navbar activeSection={activeSection} />
      <section id="home" style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'80px 20px 40px'}}>
        <Hero />
      </section>
      <section id="portfolio" style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'60px 20px'}}>
        <Portfolio />
      </section>
      <section id="about" style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'60px 20px'}}>
        <About />
      </section>
      <section id="contact" style={{minHeight:'60vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'60px 20px'}}>
        <Contact />
      </section>
    </div>
  )
}

export default App
