import { useState, useEffect } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Features from './components/Features/Features'
import Services from './components/Services/Services'
import TrustedBy from './components/TrustedBy/TrustedBy'
import Consultants from './components/Consultants/Consultants'
import AdditionalFeatures from './components/AdditionalFeatures/AdditionalFeatures'
import CTABanner from './components/CTABanner/CTABanner'
import Footer from './components/Footer/Footer'
import './App.css'

function App() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('medicore-theme')
    if (saved === 'dark') {
      setIsDark(true)
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('medicore-theme', next ? 'dark' : 'light')
  }

  return (
    <div className={`app ${isDark ? 'dark' : ''}`}>
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <main id="main-content">
        <Hero />
        <Features />
        <Services />
        <TrustedBy />
        <Consultants />
        <AdditionalFeatures />
        <CTABanner />
      </main>
      <Footer />
    </div>
  )
}

export default App
