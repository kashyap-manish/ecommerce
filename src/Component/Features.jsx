import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const promos = [
  { img: 'img/featur-1.jpg', badge: '20% OFF',      title: 'Fresh Arrivals',  sub: 'New season styles just dropped', gradient: 'linear-gradient(135deg,#a78bfa,#7c3aed)' },
  { img: 'img/featur-2.jpg', badge: 'Free Delivery', title: 'Hot Deals',       sub: 'On orders above ₹499',           gradient: 'linear-gradient(135deg,#60a5fa,#2563eb)' },
  { img: 'img/featur-3.jpg', badge: '30% OFF',       title: 'Exclusive Picks', sub: 'Limited time offer',             gradient: 'linear-gradient(135deg,#34d399,#059669)' },
]

const features = [
  { icon: 'fa-shipping-fast', title: 'Free Shipping',  desc: 'On orders over ₹499',       color: '#7c3aed', bg: '#ede9fe' },
  { icon: 'fa-user-shield',   title: 'Secure Payment', desc: '100% safe transactions',    color: '#2563eb', bg: '#dbeafe' },
  { icon: 'fa-undo-alt',      title: '14-Day Returns', desc: 'Hassle-free refund policy', color: '#059669', bg: '#d1fae5' },
  { icon: 'fa-headset',       title: '24/7 Support',   desc: 'Always here to help',       color: '#d97706', bg: '#fef3c7' },
]

const steps = [
  { icon: 'fa-search',        title: 'Browse & Discover', desc: 'Explore thousands of trending products across all categories — clothing, footwear, accessories and more.',  color: '#7c3aed', bg: '#ede9fe' },
  { icon: 'fa-cart-plus',     title: 'Add to Cart',       desc: 'Pick your favourites, choose your size and colour, and add them to your cart with a single click.',          color: '#2563eb', bg: '#dbeafe' },
  { icon: 'fa-credit-card',   title: 'Secure Checkout',   desc: 'Pay safely using UPI, cards, net banking or COD. Your payment details are always encrypted and protected.',  color: '#059669', bg: '#d1fae5' },
  { icon: 'fa-box-open',      title: 'Fast Delivery',     desc: 'Sit back and relax. Your order is packed carefully and delivered to your doorstep within 3–5 business days.', color: '#d97706', bg: '#fef3c7' },
]

const comparison = [
  { feature: 'Free Shipping',      us: true,  others: false },
  { feature: '14-Day Easy Returns',us: true,  others: false },
  { feature: '100% Genuine Products', us: true, others: true },
  { feature: '24/7 Customer Support', us: true, others: false },
  { feature: 'Exclusive Member Deals',us: true, others: false },
  { feature: 'Secure Payment Gateway',us: true, others: true },
  { feature: 'Same-Day Dispatch',  us: true,  others: false },
]

const faqs = [
  { q: 'How long does delivery take?',             a: 'Standard delivery takes 3–5 business days. Express delivery (1–2 days) is available for select pin codes at checkout.' },
  { q: 'What is your return policy?',              a: 'We offer a hassle-free 14-day return policy. Simply raise a return request from your Orders page and we\'ll arrange a pickup.' },
  { q: 'Are all products 100% genuine?',           a: 'Absolutely. Every product on Trendy Traverse is sourced directly from certified brand partners and authorised distributors.' },
  { q: 'Which payment methods are accepted?',      a: 'We accept UPI, credit/debit cards, net banking, wallets, and Cash on Delivery (COD) for eligible orders.' },
  { q: 'Can I track my order?',                    a: 'Yes! Once your order is shipped, you\'ll receive a tracking link via email and SMS to monitor your delivery in real time.' },
  { q: 'Do you offer discounts for new users?',    a: 'Yes — new users get 10% off their first order. Use code WELCOME10 at checkout. Subscribe to our newsletter for more exclusive deals.' },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay },
})

export default function Features() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <>
      {/* ── Promo Banners ── */}
      <section className="py-5" style={{ background: '#f8f9ff' }}>
        <div className="container py-3">
          <motion.div className="text-center mb-5" {...fadeUp()}>
            <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
              style={{ background: '#ede9fe', color: '#7c3aed', fontSize: '0.78rem', letterSpacing: '1.5px' }}>
              SPECIAL OFFERS
            </span>
            <h2 className="fw-bold mb-2">Deals You Can't Miss</h2>
            <p className="text-muted" style={{ maxWidth: '420px', margin: '0 auto' }}>
              Grab our best offers before they're gone.
            </p>
          </motion.div>

          <div className="row g-4 justify-content-center">
            {promos.map((p, i) => (
              <motion.div key={i} className="col-md-6 col-lg-4" {...fadeUp(i * 0.1)}>
                <Link to="/shop" className="text-decoration-none">
                  <div className="rounded-4 overflow-hidden position-relative shadow-sm"
                    style={{ transition: 'transform .25s, box-shadow .25s' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.15)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                    <img src={p.img} alt={p.title} style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.7) 0%,transparent 55%)' }} />
                    <span className="position-absolute top-0 end-0 m-3 badge rounded-pill px-3 py-2 fw-semibold"
                      style={{ background: p.gradient, color: '#fff', fontSize: '0.82rem' }}>{p.badge}</span>
                    <div className="position-absolute bottom-0 start-0 p-4 text-white">
                      <h5 className="fw-bold mb-1">{p.title}</h5>
                      <p className="mb-0 opacity-75 small">{p.sub}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Feature Icons Strip ── */}
      <section className="py-5 bg-white">
        <div className="container py-2">
          <div className="row g-4">
            {features.map((f, i) => (
              <motion.div key={i} className="col-sm-6 col-lg-3" {...fadeUp(i * 0.08)}>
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-5" style={{ background: '#f8f9ff' }}>
        <div className="container py-3">
          <motion.div className="text-center mb-5" {...fadeUp()}>
            <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
              style={{ background: '#ede9fe', color: '#7c3aed', fontSize: '0.78rem', letterSpacing: '1.5px' }}>
              SIMPLE PROCESS
            </span>
            <h2 className="fw-bold mb-2">How It Works</h2>
            <p className="text-muted" style={{ maxWidth: '420px', margin: '0 auto' }}>
              Shopping with Trendy Traverse is easy, fast, and secure — in just 4 steps.
            </p>
          </motion.div>

          <div className="row g-4 position-relative">
            {/* connector line */}
            <div className="d-none d-lg-block" style={{
              position: 'absolute', top: '52px', left: '12.5%', width: '75%',
              height: '2px', background: 'linear-gradient(90deg,#a78bfa,#60a5fa)',
              zIndex: 0,
            }} />

            {steps.map((s, i) => (
              <motion.div key={i} className="col-sm-6 col-lg-3" {...fadeUp(i * 0.1)}>
                <div className="text-center position-relative" style={{ zIndex: 1 }}>
                  {/* step number ring */}
                  <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4 position-relative"
                    style={{ width: 72, height: 72, background: s.bg, border: `3px solid ${s.color}30` }}>
                    <i className={`fas ${s.icon} fa-lg`} style={{ color: s.color }}></i>
                    <span className="position-absolute top-0 end-0 d-flex align-items-center justify-content-center rounded-circle text-white fw-bold"
                      style={{ width: 22, height: 22, background: s.color, fontSize: '0.7rem', transform: 'translate(4px,-4px)' }}>
                      {i + 1}
                    </span>
                  </div>
                  <h6 className="fw-bold mb-2">{s.title}</h6>
                  <p className="text-muted small mb-0" style={{ lineHeight: 1.7 }}>{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div className="text-center mt-5" {...fadeUp(0.4)}>
            <Link to="/shop" className="btn fw-semibold px-5 py-3 rounded-pill"
              style={{ background: 'linear-gradient(90deg,#a78bfa,#60a5fa)', color: '#fff', border: 'none' }}>
              Start Shopping <i className="fas fa-arrow-right ms-2"></i>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Comparison Table ── */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg,#0f0c29 0%,#302b63 50%,#24243e 100%)', position: 'relative', overflow: 'hidden' }}>
        {[{ top: '-80px', left: '-80px' }, { bottom: '-60px', right: '-60px' }].map((b, i) => (
          <div key={i} style={{
            position: 'absolute', width: '300px', height: '300px', borderRadius: '50%',
            background: 'radial-gradient(circle,rgba(167,139,250,0.12),transparent)',
            pointerEvents: 'none', ...b,
          }} />
        ))}
        <div className="container py-3 position-relative">
          <motion.div className="text-center mb-5" {...fadeUp()}>
            <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
              style={{ background: 'rgba(167,139,250,0.2)', color: '#c4b5fd', border: '1px solid rgba(167,139,250,0.3)', fontSize: '0.78rem', letterSpacing: '1.5px' }}>
              WHY WE STAND OUT
            </span>
            <h2 className="fw-bold text-white mb-2">Trendy Traverse vs Others</h2>
            <p className="text-white-50" style={{ maxWidth: '420px', margin: '0 auto' }}>
              See why thousands of shoppers choose us over the rest.
            </p>
          </motion.div>

          <motion.div className="row justify-content-center" {...fadeUp(0.15)}>
            <div className="col-lg-8">
              <div className="rounded-4 overflow-hidden shadow-lg" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                {/* header */}
                <div className="row g-0 text-center fw-bold"
                  style={{ background: 'rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="col-6 py-3 text-white-50 small text-start ps-4">Feature</div>
                  <div className="col-3 py-3" style={{ color: '#a78bfa' }}>
                    <i className="fas fa-store me-2"></i>Trendy Traverse
                  </div>
                  <div className="col-3 py-3 text-white-50">Others</div>
                </div>
                {/* rows */}
                {comparison.map((row, i) => (
                  <div key={i} className="row g-0 text-center align-items-center"
                    style={{
                      background: i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'transparent',
                      borderBottom: i < comparison.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    }}>
                    <div className="col-6 py-3 text-white-50 small text-start ps-4">{row.feature}</div>
                    <div className="col-3 py-3">
                      {row.us
                        ? <span className="d-inline-flex align-items-center justify-content-center rounded-circle" style={{ width: 28, height: 28, background: 'rgba(52,211,153,0.15)' }}><i className="fas fa-check" style={{ color: '#34d399', fontSize: '0.75rem' }}></i></span>
                        : <span className="d-inline-flex align-items-center justify-content-center rounded-circle" style={{ width: 28, height: 28, background: 'rgba(239,68,68,0.15)' }}><i className="fas fa-times" style={{ color: '#ef4444', fontSize: '0.75rem' }}></i></span>}
                    </div>
                    <div className="col-3 py-3">
                      {row.others
                        ? <span className="d-inline-flex align-items-center justify-content-center rounded-circle" style={{ width: 28, height: 28, background: 'rgba(52,211,153,0.15)' }}><i className="fas fa-check" style={{ color: '#34d399', fontSize: '0.75rem' }}></i></span>
                        : <span className="d-inline-flex align-items-center justify-content-center rounded-circle" style={{ width: 28, height: 28, background: 'rgba(239,68,68,0.15)' }}><i className="fas fa-times" style={{ color: '#ef4444', fontSize: '0.75rem' }}></i></span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-5 bg-white">
        <div className="container py-3">
          <motion.div className="text-center mb-5" {...fadeUp()}>
            <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
              style={{ background: '#ede9fe', color: '#7c3aed', fontSize: '0.78rem', letterSpacing: '1.5px' }}>
              GOT QUESTIONS?
            </span>
            <h2 className="fw-bold mb-2">Frequently Asked Questions</h2>
            <p className="text-muted" style={{ maxWidth: '420px', margin: '0 auto' }}>
              Everything you need to know before you shop.
            </p>
          </motion.div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              {faqs.map((faq, i) => (
                <motion.div key={i} {...fadeUp(i * 0.07)}
                  className="mb-3 rounded-4 overflow-hidden"
                  style={{ border: '1px solid', borderColor: openFaq === i ? '#a78bfa' : '#e5e7eb', transition: 'border-color .2s' }}>
                  <button
                    className="w-100 d-flex align-items-center justify-content-between px-4 py-3 fw-semibold text-start"
                    style={{ background: openFaq === i ? 'linear-gradient(90deg,#f5f3ff,#eff6ff)' : '#fff', border: 'none', cursor: 'pointer', color: openFaq === i ? '#4f46e5' : '#111827', transition: 'all .2s' }}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span>{faq.q}</span>
                    <span className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0 ms-3"
                      style={{ width: 28, height: 28, background: openFaq === i ? '#4f46e5' : '#f3f4f6', transition: 'all .2s' }}>
                      <i className={`fas fa-chevron-${openFaq === i ? 'up' : 'down'}`}
                        style={{ fontSize: '0.7rem', color: openFaq === i ? '#fff' : '#6b7280' }}></i>
                    </span>
                  </button>
                  {openFaq === i && (
                    <div className="px-4 pb-4 pt-1 text-muted" style={{ lineHeight: 1.8, fontSize: '0.95rem', background: 'linear-gradient(90deg,#f5f3ff,#eff6ff)' }}>
                      {faq.a}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div className="text-center mt-4" {...fadeUp(0.3)}>
            <p className="text-muted mb-3">Still have questions?</p>
            <Link to="/contact" className="btn fw-semibold px-5 py-2 rounded-pill"
              style={{ background: 'linear-gradient(90deg,#a78bfa,#60a5fa)', color: '#fff', border: 'none' }}>
              Contact Support <i className="fas fa-headset ms-2"></i>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
