import { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import BASE_URL from '../api'
import './TrackPage.css'
import Navbar from '../components/Navbar'
import heroImg from '../assets/imgi_22_img-header.webp'
import sendImg from '../assets/imgi_27_Predictive-analytics-in-last-mile-delivery-for-SMEs.jpg'
import airImg from '../assets/imgi_28_air-freight-1024x683.jpg'
import warehouseImg from '../assets/imgi_29_e-commerce-warehousing-1024x320.jpg'

// TODO: replace with the real mailbox once the MoversTrack domain/email is set up
const CONTACT_EMAIL = 'contact@moverstrack.example'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

const STAGE_ICONS = {
  'Order placed': '📋',
  'Picked up by courier': '🧑‍💼',
  'Arrived at origin hub': '🏭',
  'In transit': '🚚',
  'Arrived at destination hub': '📍',
  'Out for delivery': '🛵',
  'Delivered': '✅',
}

const CITY_COORDS = {
  'new york': [40.7128, -74.0060],
  'london': [51.5074, -0.1278],
  'dubai': [25.2048, 55.2708],
  'paris': [48.8566, 2.3522],
  'tokyo': [35.6762, 139.6503],
  'los angeles': [34.0522, -118.2437],
  'chicago': [41.8781, -87.6298],
  'toronto': [43.6532, -79.3832],
  'sydney': [-33.8688, 151.2093],
  'lagos': [6.5244, 3.3792],
  'abuja': [9.0579, 7.4951],
  'accra': [5.6037, -0.1870],
  'nairobi': [-1.2921, 36.8219],
  'johannesburg': [-26.2041, 28.0473],
  'amsterdam': [52.3676, 4.9041],
  'berlin': [52.5200, 13.4050],
  'madrid': [40.4168, -3.7038],
  'rome': [41.9028, 12.4964],
  'beijing': [39.9042, 116.4074],
  'shanghai': [31.2304, 121.4737],
  'singapore': [1.3521, 103.8198],
  'mumbai': [19.0760, 72.8777],
  'cairo': [30.0444, 31.2357],
}

const getCoords = (city) => {
  if (!city) return [20, 0]
  const key = city.toLowerCase().trim()
  for (const [name, coords] of Object.entries(CITY_COORDS)) {
    if (key.includes(name) || name.includes(key)) return coords
  }
  return [20, 0]
}

const TRANSLATIONS = {
  en: {
    track: 'Track your shipment',
    desc: 'MoversTrack Delivery handles your parcels with care across the globe. Enter your tracking number for real-time updates.',
    placeholder: 'e.g. TDY-2026-001',
    btn: 'Track', searching: 'Searching…',
    note: 'Enter the tracking number provided by your sender',
  },
  fr: {
    track: 'Suivez votre colis',
    desc: 'MoversTrack Delivery gère vos colis avec soin dans le monde entier.',
    placeholder: 'ex. TDY-2026-001',
    btn: 'Suivre', searching: 'Recherche…',
    note: 'Entrez le numéro de suivi fourni par votre expéditeur',
  },
  es: {
    track: 'Rastrea tu envío',
    desc: 'MoversTrack Delivery maneja tus paquetes con cuidado en todo el mundo.',
    placeholder: 'ej. TDY-2026-001',
    btn: 'Rastrear', searching: 'Buscando…',
    note: 'Ingresa el número de seguimiento proporcionado por tu remitente',
  },
  ar: {
    track: 'تتبع شحنتك',
    desc: 'تتعامل MoversTrack Delivery مع طرودك بعناية في جميع أنحاء العالم.',
    placeholder: 'مثال: TDY-2026-001',
    btn: 'تتبع', searching: 'جاري البحث…',
    note: 'أدخل رقم التتبع الذي قدمه لك المُرسِل',
  },
}

export default function TrackPage({ lang, setLang, darkMode, setDarkMode }) {
  const [input, setInput] = useState('')
  const [parcel, setParcel] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en

  const handleTrack = async (e) => {
    e.preventDefault()
    if (!input.trim()) return
    setLoading(true)
    setError('')
    setParcel(null)
    try {
      const { data } = await axios.get(`${BASE_URL}/api/track/${input.trim()}`)
      setParcel(data)
      setTimeout(() => {
        document.getElementById('result-anchor')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } catch (err) {
      setError(err.response?.data?.message || 'Tracking number not found.')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })

  const formatDateTime = (d) =>
    new Date(d).toLocaleString('en-US', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

  const getPct = (p) => Math.round((p.currentStageIndex / (p.totalStages - 1)) * 100)

  const getStatusPill = (p) => {
    if (p.paused) return <span className="status-pill paused">⏸ On Hold</span>
    if (p.currentStageIndex === p.totalStages - 1) return <span className="status-pill delivered">✅ Delivered</span>
    return <span className="status-pill active">🚚 In Transit</span>
  }

  return (
    <div className="track-page" dir={lang === 'ar' ? 'rtl' : 'ltr'}>

      <Navbar lang={lang} setLang={setLang} darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* HERO */}
      <section className="hero" id="track" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(https://picsum.photos/seed/moverstrack-hero/1600/900)` }}>
        <div className="hero-inner">
          <div className="hero-left">
            <p className="hero-tagline">🚚 MoversTrack Delivery</p>
            <h1 className="hero-title">{t.track}</h1>
            <p className="hero-desc">{t.desc}</p>
            <div className="track-card">
              <p className="track-card-label">Tracking Number</p>
              <form className="track-row" onSubmit={handleTrack}>
                <input type="text" className="track-input"
                  placeholder={t.placeholder} value={input}
                  onChange={(e) => setInput(e.target.value)} />
                <button className="track-btn" type="submit" disabled={loading}>
                  {loading ? t.searching : t.btn}
                </button>
              </form>
              <p className="track-card-note">{t.note}</p>
              {error && <div className="track-error">⚠️ {error}</div>}
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-stats-dark">
              <div className="stat-box-dark">
                <div className="stat-num">50k+</div>
                <div className="stat-label">Parcels delivered</div>
              </div>
              <div className="stat-box-dark">
                <div className="stat-num">200+</div>
                <div className="stat-label">Countries covered</div>
              </div>
              <div className="stat-box-dark">
                <div className="stat-num">24/7</div>
                <div className="stat-label">Live tracking</div>
              </div>
              <div className="stat-box-dark">
                <div className="stat-num">99%</div>
                <div className="stat-label">Success rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="quick-actions">
        <div className="quick-actions-inner">
          <div className="quick-card featured">
            <img className="quick-card-img" src={sendImg} alt="Send Shipment" />
            <div className="quick-card-content">
              <p className="quick-title">Send Shipment</p>
              <p className="quick-desc">Start shipping with ease worldwide</p>
            </div>
          </div>
          <div className="quick-card">
            <img className="quick-card-img" src={airImg} alt="Track Package" />
            <div className="quick-card-content">
              <p className="quick-title">Track Package</p>
              <p className="quick-desc">Real-time tracking updates</p>
            </div>
          </div>
          <div className="quick-card">
            <img className="quick-card-img" src={warehouseImg} alt="Business Solutions" />
            <div className="quick-card-content">
              <p className="quick-title">Business Solutions</p>
              <p className="quick-desc">Tailored logistics for businesses</p>
            </div>
          </div>
          <div className="quick-card">
            <img className="quick-card-img" src={heroImg} alt="Help & Support" />
            <div className="quick-card-content">
              <p className="quick-title">Help & Support</p>
              <p className="quick-desc">24/7 customer assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* RESULT */}
      {parcel && (
        <section className="result-section" id="result-anchor">
          <div className="result-section-inner">
            <div className="parcel-result">
              <div className="result-header">
                <div>
                  <p className="result-eyebrow">Tracking number</p>
                  <p className="result-tracking">{parcel.trackingNumber}</p>
                  <p className="result-route">{parcel.origin} → {parcel.destination}</p>
                </div>
                {getStatusPill(parcel)}
              </div>
              <div className="result-body">
                {parcel.paused && (
                  <div className="hold-banner">
                    <span className="hold-icon">⏸</span>
                    <div>
                      <p className="hold-title">Shipment is temporarily on hold</p>
                      <p className="hold-sub">{parcel.pauseReason ? `Reason: ${parcel.pauseReason}` : 'Your parcel will continue moving soon.'}</p>
                      <p className="hold-sub">We apologize for the inconvenience.</p>
                    </div>
                  </div>
                )}
                <div className="progress-section">
                  <div className="progress-header">
                    <span className="progress-title">Delivery progress</span>
                    <span className="progress-pct">{getPct(parcel)}% complete</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${getPct(parcel)}%` }} />
                  </div>
                  <div className="progress-ends">
                    <span>{parcel.origin}</span>
                    <span>{parcel.destination}</span>
                  </div>
                </div>
                <div className="map-section">
                  <p className="details-title">Current Location — {parcel.currentLocation}</p>
                  <div className="map-wrap">
                    <MapContainer center={getCoords(parcel.currentLocation)} zoom={10}
                      style={{ height: '300px', width: '100%', borderRadius: '10px' }}
                      key={parcel.currentLocation}>
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; OpenStreetMap contributors' />
                      <Marker position={getCoords(parcel.currentLocation)}>
                        <Popup>{parcel.currentLocation}</Popup>
                      </Marker>
                    </MapContainer>
                  </div>
                </div>
                <div className="persons-grid">
                  <div className="person-card">
                    <p className="person-card-title">📤 Sender Info</p>
                    <div className="person-row"><span className="person-label">Name</span><span className="person-val">{parcel.sender?.name}</span></div>
                    {parcel.sender?.phone && <div className="person-row"><span className="person-label">Phone</span><span className="person-val">{parcel.sender.phone}</span></div>}
                    {parcel.sender?.address && <div className="person-row"><span className="person-label">Address</span><span className="person-val">{parcel.sender.address}</span></div>}
                    {parcel.sender?.country && <div className="person-row"><span className="person-label">Country</span><span className="person-val">{parcel.sender.country}</span></div>}
                  </div>
                  <div className="person-card">
                    <p className="person-card-title">📥 Recipient Info</p>
                    <div className="person-row"><span className="person-label">Name</span><span className="person-val">{parcel.recipient?.name}</span></div>
                    {parcel.recipient?.phone && <div className="person-row"><span className="person-label">Phone</span><span className="person-val">{parcel.recipient.phone}</span></div>}
                    {parcel.recipient?.address && <div className="person-row"><span className="person-label">Address</span><span className="person-val">{parcel.recipient.address}</span></div>}
                    {parcel.recipient?.country && <div className="person-row"><span className="person-label">Country</span><span className="person-val">{parcel.recipient.country}</span></div>}
                  </div>
                </div>
                <div className="shipment-details">
                  <p className="details-title">Shipment Details</p>
                  <div className="details-grid">
                    <div className="detail-item"><span className="detail-label">Track ID</span><span className="detail-val">{parcel.trackingNumber}</span></div>
                    <div className="detail-item"><span className="detail-label">Status</span><span className="detail-val">{parcel.paused ? 'On Hold' : parcel.currentStage}</span></div>
                    <div className="detail-item"><span className="detail-label">Origin</span><span className="detail-val">{parcel.origin}</span></div>
                    <div className="detail-item"><span className="detail-label">Destination</span><span className="detail-val">{parcel.destination}</span></div>
                    <div className="detail-item"><span className="detail-label">Current Location</span><span className="detail-val">{parcel.currentLocation}</span></div>
                    <div className="detail-item"><span className="detail-label">Est. Delivery</span><span className="detail-val">{formatDate(parcel.estimatedDelivery)}</span></div>
                    <div className="detail-item"><span className="detail-label">Date Created</span><span className="detail-val">{formatDateTime(parcel.createdAt)}</span></div>
                  </div>
                </div>
                {parcel.packages && parcel.packages.length > 0 && (
                  <div className="packages-section">
                    <p className="details-title">Package Details</p>
                    {parcel.packages.map((pkg, i) => (
                      <div key={i} className="pkg-item">
                        <table className="packages-table">
                          <thead><tr><th>#</th><th>Item Name</th><th>Weight</th><th>Quantity</th></tr></thead>
                          <tbody><tr><td>{i + 1}</td><td>{pkg.itemName}</td><td>{pkg.weight}</td><td>{pkg.quantity}</td></tr></tbody>
                        </table>
                        {pkg.images && pkg.images.length > 0 && (
                          <div className="pkg-images">
                            {pkg.images.map((img, j) => <img key={j} src={img} alt={`pkg${i}`} className="pkg-img" />)}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                <div className="timeline-section">
                  <p className="details-title">Shipment History</p>
                  <div className="timeline">
                    {parcel.timeline.slice().reverse().map((entry, i) => (
                      <div className="t-item" key={i}>
                        <div className={`t-icon-wrap ${i === 0 ? 'current' : 'completed'}`}>
                          <span className="t-icon">{STAGE_ICONS[entry.stage] || '📦'}</span>
                        </div>
                        <div className="t-body">
                          <p className="t-stage-name">{entry.stage}</p>
                          {entry.location && <p className="t-location">📍 {entry.location}</p>}
                          {entry.note && <p className="t-note">{entry.note}</p>}
                          <p className="t-time">{formatDateTime(entry.timestamp)}</p>
                        </div>
                      </div>
                    ))}
                    {parcel.stages.slice(parcel.currentStageIndex + 1).map((stage, i) => (
                      <div className="t-item" key={`p-${i}`}>
                        <div className="t-icon-wrap pending">
                          <span className="t-icon" style={{ opacity: 0.3 }}>{STAGE_ICONS[stage] || '📦'}</span>
                        </div>
                        <div className="t-body">
                          <p className="t-stage-name pending-text">{stage}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="about-inner">
          <div className="about-left">
            <p className="section-eyebrow">About MoversTrack Delivery</p>
            <h2 className="section-title">Your trusted logistics partner since 2004</h2>
            <p className="section-desc">MoversTrack Delivery is a global logistics company built on speed, reliability, and transparency. We handle everything from standard parcels to diplomatic priority packages across 200+ countries.</p>
            <div className="about-points">
              <div className="about-point"><div className="point-icon">✅</div><p className="point-text"><b>Reliable delivery</b> — We handle your parcels with the utmost care.</p></div>
              <div className="about-point"><div className="point-icon">📍</div><p className="point-text"><b>Real-time tracking</b> — Track your shipment at every stage.</p></div>
              <div className="about-point"><div className="point-icon">🤝</div><p className="point-text"><b>Diplomatic priority</b> — We specialize in the secure and fast delivery of diplomatic priority packages worldwide, with a focus on confidentiality, reliability, and on-time service.</p></div>
            </div>
          </div>
          <div className="about-right">
            <div className="about-card">
              <img className="about-card-img" src="https://picsum.photos/seed/road-transport/992/620" alt="Road Transport" />
              <div className="about-card-body"><p className="about-card-title">Road Transport</p><p className="about-card-desc">Fast road delivery across all major cities worldwide.</p></div>
            </div>
            <div className="about-card">
              <img className="about-card-img" src="https://picsum.photos/seed/air-freight/992/620" alt="Air Freight" />
              <div className="about-card-body"><p className="about-card-title">Air Freight</p><p className="about-card-desc">Express air delivery for urgent and high-value shipments.</p></div>
            </div>
            <div className="about-card">
              <img className="about-card-img" src="https://picsum.photos/seed/warehousing/992/620" alt="Warehousing" />
              <div className="about-card-body"><p className="about-card-title">Warehousing</p><p className="about-card-desc">Secure storage at all major hubs worldwide.</p></div>
            </div>
            <div className="about-card">
              <img className="about-card-img" src="https://picsum.photos/seed/last-mile/768/470" alt="Last Mile" />
              <div className="about-card-body"><p className="about-card-title">Last Mile</p><p className="about-card-desc">Doorstep delivery to any address anywhere in the world.</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="values-section">
        <div className="values-inner">
          <div className="section-header">
            <p className="section-eyebrow">Why choose us</p>
            <h2 className="section-title">Delivery Unlimited</h2>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-img-wrap"><img className="value-img" src="https://picsum.photos/seed/fast-delivery/768/470" alt="Fast Delivery" /></div>
              <h3 className="value-title">Fast Delivery</h3>
              <p className="value-desc">We move fast so your parcels arrive on time, every time across the globe.</p>
            </div>
            <div className="value-card">
              <div className="value-img-wrap"><img className="value-img" src="https://picsum.photos/seed/global-coverage/992/620" alt="Global Coverage" /></div>
              <h3 className="value-title">Global Coverage</h3>
              <p className="value-desc">200+ countries covered with reliable logistics solutions for all your needs.</p>
            </div>
            <div className="value-card">
              <div className="value-img-wrap"><img className="value-img" src="https://picsum.photos/seed/supply-chain/992/620" alt="Supply Chain" /></div>
              <h3 className="value-title">Supply Chain</h3>
              <p className="value-desc">End-to-end supply chain solutions with full transparency and real-time tracking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="services-inner">
          <div className="section-header">
            <p className="section-eyebrow">What we offer</p>
            <h2 className="section-title">Our Services</h2>
          </div>
          <div className="services-grid">
            <div className="service-card"><img className="service-card-img" src="https://picsum.photos/seed/air-freight/992/620" alt="Air Freight" /><div className="service-card-body"><p className="service-title">Air Freight</p><p className="service-desc">Fast international air cargo with full tracking and customs support.</p></div></div>
            <div className="service-card"><img className="service-card-img" src="https://picsum.photos/seed/courier-freight/768/470" alt="Courier Freight" /><div className="service-card-body"><p className="service-title">Courier Freight</p><p className="service-desc">Door-to-door courier services for documents and packages worldwide.</p></div></div>
            <div className="service-card"><img className="service-card-img" src="https://picsum.photos/seed/animal-shipping/768/470" alt="Animal Shipping" /><div className="service-card-body"><p className="service-title">Animal Shipping</p><p className="service-desc">Safe animal transport with all necessary documentation and care.</p></div></div>
            <div className="service-card"><img className="service-card-img" src="https://picsum.photos/seed/road-transportation/992/620" alt="Road Transportation" /><div className="service-card-body"><p className="service-title">Road Transportation</p><p className="service-desc">Reliable road freight across continents with real-time GPS tracking.</p></div></div>
            <div className="service-card"><img className="service-card-img" src="https://picsum.photos/seed/sea-freight/992/620" alt="Sea Freight" /><div className="service-card-body"><p className="service-title">Sea Freight</p><p className="service-desc">Cost-effective ocean shipping for bulk cargo globally.</p></div></div>
            <div className="service-card"><img className="service-card-img" src="https://picsum.photos/seed/railway-delivery/992/620" alt="Railway Delivery" /><div className="service-card-body"><p className="service-title">Railway Delivery</p><p className="service-desc">Eco-friendly railway logistics across major rail networks.</p></div></div>
          </div>
        </div>
      </section>

      {/* GET IN TOUCH */}
      <section className="touch-section">
        <div className="touch-inner">
          <div className="section-header">
            <h2 className="section-title">Get In Touch</h2>
          </div>
          <div className="touch-grid">
            <div className="touch-card"><div className="touch-icon">🎧</div><h3 className="touch-title">Customer Support</h3><p className="touch-desc">Need help? Get updates on your deliveries or report any issues. Available 24/7.</p></div>
            <div className="touch-card"><div className="touch-icon">💼</div><h3 className="touch-title">Business Enquiries</h3><p className="touch-desc">Let's talk business! Connect with our team to discuss your logistics needs.</p></div>
            <div className="touch-card"><div className="touch-icon">📞</div><h3 className="touch-title">Call Us</h3><p className="touch-desc">Reach us directly at +13477658143. Mon-Sat 8am-6pm.</p></div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <p className="footer-brand-name">MoversTrack</p>
              <p className="footer-brand-tag">delivery unlimited</p>
              <p className="footer-brand-desc">Fast and reliable parcel delivery across the globe since 2004.</p>
              <p className="footer-phone">📞 +13477658143</p>
              <p className="footer-email">✉️ {CONTACT_EMAIL}</p>
            </div>
            <div className="footer-col">
              <p className="footer-col-title">Quick Links</p>
              <a href="#track">Track Order</a>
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
              <Link to="/services">Railway Delivery</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="footer-copy">© 2025 <span>MoversTrack Delivery</span>. All rights reserved.</p>
            <p className="footer-copy">Delivering worldwide since 2004</p>
          </div>
        </div>
      </footer>

    </div>
  )
}