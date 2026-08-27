import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
]

export default function Navbar({ lang, setLang, darkMode, setDarkMode }) {
  const [langOpen, setLangOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const currentLang = LANGUAGES.find(l => l.code === lang)

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="nav-logo">
          <span className="nav-logo-text">moverstrack</span>
          <span className="nav-logo-tagline">delivery unlimited</span>
        </Link>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          <Link to="/" className="nav-track-btn nav-track-btn-mobile" onClick={() => setMenuOpen(false)}>Track Order</Link>
        </div>
        <div className="nav-right">
          <div className="lang-wrap">
            <div className="lang-switcher" onClick={() => setLangOpen(!langOpen)}>
              <span>{currentLang.flag}</span>
              <span className="lang-label">{currentLang.label}</span>
              <span>▾</span>
            </div>
            {langOpen && (
              <div className="lang-dropdown">
                {LANGUAGES.map(l => (
                  <div key={l.code}
                    className={`lang-option ${lang === l.code ? 'active' : ''}`}
                    onClick={() => { setLang(l.code); setLangOpen(false) }}>
                    <span>{l.flag}</span> {l.label}
                  </div>
                ))}
              </div>
            )}
          </div>
          <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)} title="Toggle dark mode">
            {darkMode ? '☀️' : '🌙'}
          </button>
          <Link to="/" className="nav-track-btn nav-track-btn-desktop">Track Order</Link>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
  )
}