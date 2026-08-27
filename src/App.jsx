import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import TrackPage from './pages/TrackPage'
import AdminPage from './pages/AdminPage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import ContactPage from './pages/ContactPage'

export default function App() {
  const [lang, setLang] = useState('en')
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    document.body.className = darkMode ? 'dark' : 'light'
  }, [darkMode])

  return (
    <Routes>
      <Route path="/" element={<TrackPage lang={lang} setLang={setLang} darkMode={darkMode} setDarkMode={setDarkMode} />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/about" element={<AboutPage lang={lang} setLang={setLang} darkMode={darkMode} setDarkMode={setDarkMode} />} />
      <Route path="/services" element={<ServicesPage lang={lang} setLang={setLang} darkMode={darkMode} setDarkMode={setDarkMode} />} />
      <Route path="/contact" element={<ContactPage lang={lang} setLang={setLang} darkMode={darkMode} setDarkMode={setDarkMode} />} />
    </Routes>
  )
}