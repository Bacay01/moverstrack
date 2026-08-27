import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import './AboutPage.css'

// TODO: replace with the real mailbox once the MoversTrack domain/email is set up
const CONTACT_EMAIL = 'contact@moverstrack.example'

export default function AboutPage({ lang, setLang, darkMode, setDarkMode }) {
  return (
    <div className="page">

      <Navbar lang={lang} setLang={setLang} darkMode={darkMode} setDarkMode={setDarkMode} />

      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="page-eyebrow">Who we are</p>
          <h1 className="page-title">About MoversTrack Delivery</h1>
          <p className="page-subtitle">A global logistics company built on speed, reliability, and transparency since 2004.</p>
        </div>
      </section>

      <section className="content-section">
        <div className="content-inner">
          <div className="two-col">
            <div>
              <p className="section-eyebrow">Our Story</p>
              <h2 className="section-title-sm">Built for the world</h2>
              <p className="section-body">MoversTrack Delivery was founded in 2004 with a simple mission — make parcel delivery fast, affordable, and fully transparent for everyone. We specialize in handling everything from everyday parcels to diplomatic priority packages across 200+ countries.</p>
              <p className="section-body">Today we serve thousands of customers worldwide, delivering everything from documents to large cargo with full real-time tracking at every step of the journey.</p>
            </div>
            <div className="story-stats">
              <div className="stat-card"><p className="stat-num">50k+</p><p className="stat-label">Parcels delivered</p></div>
              <div className="stat-card"><p className="stat-num">200+</p><p className="stat-label">Countries covered</p></div>
              <div className="stat-card"><p className="stat-num">99%</p><p className="stat-label">Success rate</p></div>
              <div className="stat-card"><p className="stat-num">2004</p><p className="stat-label">Founded</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section bg-gray">
        <div className="content-inner">
          <div className="section-header-center">
            <p className="section-eyebrow">What drives us</p>
            <h2 className="section-title-sm">Our Core Values</h2>
          </div>
          <div className="values-grid">
            <div className="value-card"><div className="value-icon">🚀</div><h3 className="value-title">Speed</h3><p className="value-desc">We move fast so your parcels arrive on time, every time.</p></div>
            <div className="value-card"><div className="value-icon">🔒</div><h3 className="value-title">Safety</h3><p className="value-desc">Every parcel is handled with care and insured against damage.</p></div>
            <div className="value-card"><div className="value-icon">📍</div><h3 className="value-title">Transparency</h3><p className="value-desc">Full real-time tracking so you always know where your parcel is.</p></div>
            <div className="value-card"><div className="value-icon">🤝</div><h3 className="value-title">Trust</h3><p className="value-desc">We are accountable, honest, and committed to our customers.</p></div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-inner">
          <h2 className="cta-title">Ready to ship with us?</h2>
          <p className="cta-desc">Track your parcel or get in touch with our team today.</p>
          <div className="cta-btns">
            <Link to="/" className="cta-btn-primary">Track a Parcel</Link>
            <Link to="/contact" className="cta-btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <p className="footer-brand-name">MoversTrack<span> Delivery</span></p>
              <p className="footer-brand-desc">Fast and reliable parcel delivery across the globe since 2004.</p>
              <p className="footer-phone">📞 +13477658143</p>
              <p className="footer-email">✉️ {CONTACT_EMAIL}</p>
            </div>
            <div className="footer-col">
              <p className="footer-col-title">Quick Links</p>
              <Link to="/">Track Order</Link>
              <Link to="/about">About Us</Link>
              <Link to="/services">Services</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div className="footer-col">
              <p className="footer-col-title">Our Services</p>
              <Link to="/services">Air Freight</Link>
              <Link to="/services">Courier Freight</Link>
              <Link to="/services">Animal Shipping</Link>
              <Link to="/services">Sea Freight</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="footer-copy">© 2026 <span>MoversTrack Delivery</span>. All rights reserved.</p>
            <p className="footer-copy">Delivering worldwide since 2004</p>
          </div>
        </div>
      </footer>

    </div>
  )
}