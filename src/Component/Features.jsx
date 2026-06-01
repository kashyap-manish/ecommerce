import React from 'react'
import { Link } from 'react-router-dom'

const promos = [
  {
    img: 'img/featur-1.jpg',
    badge: '20% OFF',
    title: 'Fresh Arrivals',
    sub: 'New season styles just dropped',
    gradient: 'linear-gradient(135deg,#a78bfa,#7c3aed)',
  },
  {
    img: 'img/featur-2.jpg',
    badge: 'Free Delivery',
    title: 'Hot Deals',
    sub: 'On orders above ₹499',
    gradient: 'linear-gradient(135deg,#60a5fa,#2563eb)',
  },
  {
    img: 'img/featur-3.jpg',
    badge: '30% OFF',
    title: 'Exclusive Picks',
    sub: 'Limited time offer',
    gradient: 'linear-gradient(135deg,#34d399,#059669)',
  },
]

const features = [
  { icon: 'fa-shipping-fast', title: 'Free Shipping',    desc: 'On orders over ₹499',      color: '#7c3aed', bg: '#ede9fe' },
  { icon: 'fa-user-shield',   title: 'Secure Payment',   desc: '100% safe transactions',   color: '#2563eb', bg: '#dbeafe' },
  { icon: 'fa-undo-alt',      title: '14-Day Returns',   desc: 'Hassle-free refund policy', color: '#059669', bg: '#d1fae5' },
  { icon: 'fa-headset',       title: '24/7 Support',     desc: 'Always here to help',       color: '#d97706', bg: '#fef3c7' },
]

export default function Features() {
  return (
    <>
      {/* ── Promo Banners ── */}
      <section className="py-5" style={{ background: '#f8f9ff' }}>
        <div className="container py-3">
          <div className="text-center mb-5">
            <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
              style={{ background: '#ede9fe', color: '#7c3aed', fontSize: '0.78rem', letterSpacing: '1.5px' }}>
              SPECIAL OFFERS
            </span>
            <h2 className="fw-bold mb-2">Deals You Can't Miss</h2>
            <p className="text-muted" style={{ maxWidth: '420px', margin: '0 auto' }}>
              Grab our best offers before they're gone.
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            {promos.map((p, i) => (
              <div key={i} className="col-md-6 col-lg-4">
                <Link to="/shop" className="text-decoration-none">
                  <div className="rounded-4 overflow-hidden position-relative shadow-sm"
                    style={{ transition: 'transform .25s, box-shadow .25s' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.15)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                    <img src={p.img} alt={p.title}
                      style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block' }} />
                    {/* overlay */}
                    <div style={{
                      position: 'absolute', inset: 0,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 55%)',
                    }} />
                    {/* badge */}
                    <span className="position-absolute top-0 end-0 m-3 badge rounded-pill px-3 py-2 fw-semibold"
                      style={{ background: p.gradient, color: '#fff', fontSize: '0.82rem' }}>
                      {p.badge}
                    </span>
                    {/* text */}
                    <div className="position-absolute bottom-0 start-0 p-4 text-white">
                      <h5 className="fw-bold mb-1">{p.title}</h5>
                      <p className="mb-0 opacity-75 small">{p.sub}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Feature Icons Strip ── */}
      <section className="py-5 bg-white">
        <div className="container py-2">
          <div className="row g-4">
            {features.map((f, i) => (
              <div key={i} className="col-sm-6 col-lg-3">
                <div className="d-flex align-items-center gap-3 rounded-4 p-4 h-100"
                  style={{ border: '1px solid #f0f0f0', transition: 'all .2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = f.bg; e.currentTarget.style.borderColor = f.color + '40'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = ''; e.currentTarget.style.borderColor = '#f0f0f0'; e.currentTarget.style.transform = ''; }}>
                  <div className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-3"
                    style={{ width: 56, height: 56, background: f.bg }}>
                    <i className={`fas ${f.icon} fa-lg`} style={{ color: f.color }}></i>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">{f.title}</h6>
                    <p className="text-muted mb-0 small">{f.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
