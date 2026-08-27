import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import BASE_URL from '../api'
import './ContactPage.css'

// TODO: replace with the real mailbox once the MoversTrack domain/email is set up
const CONTACT_EMAIL = 'contact@moverstrack.example'

export default function ContactPage({ lang, setLang, darkMode, setDarkMode }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

 const handleSubmit = async (e) => {
  e.preventDefault()
  try {
    const res = await fetch(`${BASE_URL}/api/contact`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
})
    if (res.ok) {
      setSent(true)
      setForm({ name: '', email: '', phone: '', message: '' })
    }
  } catch (err) {
    console.error('Failed to send message', err)
  }
}

  return (
    <div className="page">

      <Navbar lang={lang} setLang={setLang} darkMode={darkMode} setDarkMode={setDarkMode} />

      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="page-eyebrow">Get in touch</p>
          <h1 className="page-title">Contact Us</h1>
          <p className="page-subtitle">Have a question or need a quote? Our team is ready to help you 24/7.</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-inner">
          <div className="info-cards">
            <div className="info-card">
              <div className="info-icon">📞</div>
              <h3 className="info-title">Phone</h3>
              <p className="info-text">+13477658143<br />Mon - Sat, 8am - 6pm</p>
            </div>
           <div className="info-card">
  <div className="info-icon">✉️</div>
  <h3 className="info-title">Email</h3>
  <p className="info-text">{CONTACT_EMAIL}<br />We reply within 24 hours</p>
</div>
            <div className="info-card">
              <div className="info-icon">🌍</div>
              <h3 className="info-title">Coverage</h3>
              <p className="info-text">200+ countries<br />Worldwide delivery</p>
            </div>
            <div className="info-card">
              <div className="info-icon">🕐</div>
              <h3 className="info-title">Working Hours</h3>
              <p className="info-text">Monday - Friday: 8am - 6pm<br />Saturday: 9am - 4pm<br />Sunday: Closed</p>
            </div>
          </div>

          <div className="contact-form-wrap">
            <div className="form-left">
              <h2 className="form-title">Send us a message</h2>
              <p className="form-desc">Fill out the form and our team will get back to you within 24 hours.</p>
              {sent && (
                <div className="form-success">✅ Message sent! We'll get back to you within 24 hours.</div>
              )}
              <div className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Full name</label>
                    <input type="text" placeholder="John Doe"
                      value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Email address</label>
                    <input type="email" placeholder="john@example.com"
                      value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Phone number</label>
                  <input type="tel" placeholder="+1 800 000 0000"
                    value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea rows={5} placeholder="Tell us how we can help you..."
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>
                <button className="submit-btn" onClick={handleSubmit}>Send Message →</button>
              </div>
            </div>
            <div className="form-right">
              <div className="map-placeholder">
                <div className="map-icon">🌍</div>
                <p className="map-text">Worldwide Coverage</p>
                <p className="map-sub">200+ countries served since 2004</p>
              </div>
              <div className="social-links">
                <p className="social-title">Follow us</p>
                <div className="social-icons">
                  <a href="#" className="social-icon">𝕏</a>
                  <a href="#" className="social-icon">f</a>
                  <a href="#" className="social-icon">in</a>
                  <a href="#" className="social-icon">📸</a>
                </div>
              </div>
            </div>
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