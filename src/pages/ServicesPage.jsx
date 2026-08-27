import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import './ServicesPage.css'

export default function ServicesPage({ lang, setLang, darkMode, setDarkMode }) {
  return (
    <div className="page">

      <Navbar lang={lang} setLang={setLang} darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* HERO */}
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="page-eyebrow">What we offer</p>
          <h1 className="page-title">Our Services</h1>
          <p className="page-subtitle">
            From standard delivery to diplomatic priority packages, we have a solution for every shipping need.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="content-section">
        <div className="content-inner">
          <div className="services-grid">
            <div className="service-card">
              <img className="service-card-img" src="https://picsum.photos/seed/air-freight/992/620" alt="Air Freight" />
              <div className="service-card-body">
                <h3 className="service-title">Air Freight</h3>
                <p className="service-desc">Fast international air cargo services with full tracking and customs clearance support across 200+ countries.</p>
                <ul className="service-features">
                  <li>✅ Same-day & next-day options</li>
                  <li>✅ Full customs support</li>
                  <li>✅ Real-time tracking</li>
                  <li>✅ Door-to-door delivery</li>
                </ul>
              </div>
            </div>
            <div className="service-card featured">
              <div className="featured-badge">Most Popular</div>
              <img className="service-card-img" src="https://picsum.photos/seed/courier-freight/768/470" alt="Courier Freight" />
              <div className="service-card-body">
                <h3 className="service-title">Courier Freight</h3>
                <p className="service-desc">Door-to-door courier services for documents and small packages with guaranteed delivery worldwide.</p>
                <ul className="service-features">
                  <li>✅ Express delivery</li>
                  <li>✅ Document handling</li>
                  <li>✅ Signature confirmation</li>
                  <li>✅ Insurance included</li>
                </ul>
              </div>
            </div>
            <div className="service-card">
              <img className="service-card-img" src="https://picsum.photos/seed/animal-shipping/768/470" alt="Animal Shipping" />
              <div className="service-card-body">
                <h3 className="service-title">Animal Shipping</h3>
                <p className="service-desc">Safe and humane animal transport with all necessary documentation, health certificates and specialized care.</p>
                <ul className="service-features">
                  <li>✅ Licensed handlers</li>
                  <li>✅ Health documentation</li>
                  <li>✅ Climate controlled</li>
                  <li>✅ Live monitoring</li>
                </ul>
              </div>
            </div>
            <div className="service-card">
              <img className="service-card-img" src="https://picsum.photos/seed/road-transportation/992/620" alt="Road Transportation" />
              <div className="service-card-body">
                <h3 className="service-title">Road Transportation</h3>
                <p className="service-desc">Reliable road freight across continents with real-time GPS tracking and dedicated drivers.</p>
                <ul className="service-features">
                  <li>✅ GPS tracking</li>
                  <li>✅ Bulk shipments</li>
                  <li>✅ Dedicated drivers</li>
                  <li>✅ Scheduled pickups</li>
                </ul>
              </div>
            </div>
            <div className="service-card">
              <img className="service-card-img" src="https://picsum.photos/seed/sea-freight/992/620" alt="Sea Freight" />
              <div className="service-card-body">
                <h3 className="service-title">Sea Freight</h3>
                <p className="service-desc">Cost-effective ocean shipping for bulk cargo and large shipments globally with full container options.</p>
                <ul className="service-features">
                  <li>✅ FCL & LCL options</li>
                  <li>✅ Port to port</li>
                  <li>✅ Customs clearance</li>
                  <li>✅ Cargo insurance</li>
                </ul>
              </div>
            </div>
            <div className="service-card">
              <img className="service-card-img" src="https://picsum.photos/seed/railway-delivery/992/620" alt="Railway Delivery" />
              <div className="service-card-body">
                <h3 className="service-title">Railway Delivery</h3>
                <p className="service-desc">Efficient and eco-friendly railway logistics across major rail networks with competitive pricing.</p>
                <ul className="service-features">
                  <li>✅ Eco-friendly</li>
                  <li>✅ Heavy cargo</li>
                  <li>✅ Cross-border</li>
                  <li>✅ Scheduled departures</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="content-section bg-dark">
        <div className="content-inner">
          <div className="section-header-center">
            <p className="page-eyebrow">Simple process</p>
            <h2 className="section-title-sm white">How It Works</h2>
          </div>
          <div className="steps-grid">
            <div className="step"><div className="step-num">01</div><h3 className="step-title">Book your shipment</h3><p className="step-desc">Contact us with your parcel details and we'll arrange a pickup.</p></div>
            <div className="step-arrow">→</div>
            <div className="step"><div className="step-num">02</div><h3 className="step-title">We pick it up</h3><p className="step-desc">Our courier collects your parcel and logs it into our system.</p></div>
            <div className="step-arrow">→</div>
            <div className="step"><div className="step-num">03</div><h3 className="step-title">Track in real-time</h3><p className="step-desc">Use your tracking number to follow your parcel every step of the way.</p></div>
            <div className="step-arrow">→</div>
            <div className="step"><div className="step-num">04</div><h3 className="step-title">Delivered!</h3><p className="step-desc">Your parcel arrives safely at its destination on time.</p></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner">
          <h2 className="cta-title">Ready to ship?</h2>
          <p className="cta-desc">Contact us today and we'll find the best solution for your needs.</p>
          <div className="cta-btns">
            <Link to="/contact" className="cta-btn-primary">Get in Touch</Link>
            <Link to="/" className="cta-btn-outline">Track a Parcel</Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <p className="footer-brand-name">MoversTrack<span> Delivery</span></p>
              <p className="footer-brand-desc">Fast and reliable parcel delivery across the globe since 2004.</p>
              <p className="footer-phone">📞 +13477658143</p>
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