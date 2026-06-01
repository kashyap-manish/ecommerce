import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import EnquiryPopup from '../Component/EnquiryPopup'
import About from '../Component/About'
import Features from '../Component/Features'
import Facts from '../Component/Facts'
import Testimonials from '../Component/Testimonials'
import Product from '../Component/Product'
import BestSeller from '../Component/BestSeller'

import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';

const carouselImages = [
  'img/carousel1.jpg', 'img/carousel2.jpg', 'img/carousel3.jpg',
  'img/carousel4.jpg', 'img/carousel5.jpg',
];

const categories = [
  { icon: 'fa-tshirt',       label: 'Clothing',    link: '/category/clothing' },
  { icon: 'fa-shoe-prints',  label: 'Footwear',    link: '/category/footwear' },
  { icon: 'fa-gem',          label: 'Accessories', link: '/category/accessories' },
  { icon: 'fa-glasses',      label: 'Eyewear',     link: '/category/eyewear' },
  { icon: 'fa-hat-cowboy',   label: 'Headwear',    link: '/category/headwear' },
  { icon: 'fa-shopping-bag', label: 'Bags',        link: '/category/bags' },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveSlide(p => (p + 1) % carouselImages.length), 3500);
    return () => clearInterval(t);
  }, []);

  const carouselOptions = {
    loop: true, autoplay: true, autoplayTimeout: 3500,
    nav: true, items: 1, animateOut: 'fadeOut', smartSpeed: 700,
    navText: [
      '<span class="carousel-nav-btn"><i class="fas fa-chevron-left"></i></span>',
      '<span class="carousel-nav-btn"><i class="fas fa-chevron-right"></i></span>',
    ],
  };

  return (
    <>
      <EnquiryPopup />

      {/* ── HERO ── */}
      <section style={{
        background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
        minHeight: '92vh', display: 'flex', alignItems: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* decorative blobs */}
        {[{ top: '-120px', left: '-120px', size: '420px', opacity: 0.12 },
          { bottom: '-100px', right: '-80px', size: '380px', opacity: 0.10 }].map((b, i) => (
          <div key={i} style={{
            position: 'absolute', borderRadius: '50%',
            width: b.size, height: b.size,
            background: 'radial-gradient(circle, #a78bfa, transparent)',
            opacity: b.opacity, top: b.top, left: b.left, bottom: b.bottom, right: b.right,
            pointerEvents: 'none',
          }} />
        ))}

        <div className="container py-5 position-relative">
          <div className="row g-5 align-items-center">

            {/* LEFT */}
            <motion.div className="col-lg-6 text-white"
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}>
              <span className="badge rounded-pill px-3 py-2 mb-4 d-inline-flex align-items-center gap-2"
                style={{ background: 'rgba(167,139,250,0.2)', color: '#c4b5fd', border: '1px solid rgba(167,139,250,0.3)', fontSize: '0.78rem', letterSpacing: '1.5px' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#a78bfa', display: 'inline-block', animation: 'pulse 1.5s infinite' }}></span>
                NEW COLLECTION 2025
              </span>

              <h1 className="fw-bold mb-4" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', lineHeight: 1.15 }}>
                Discover Your
                <span style={{
                  display: 'block',
                  background: 'linear-gradient(90deg, #a78bfa, #60a5fa)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>Perfect Style</span>
              </h1>

              <p className="mb-5 opacity-75" style={{ fontSize: '1.1rem', lineHeight: 1.8, maxWidth: '480px' }}>
                Explore premium fashion, trending outfits, and exclusive deals — all in one place.
                Elevate your wardrobe with Trendy Traverse.
              </p>

              <div className="d-flex flex-column flex-sm-row gap-3 mb-5">
                <Link to="/shop"
                  className="btn fw-semibold px-5 py-3 rounded-pill"
                  style={{ background: 'linear-gradient(90deg,#a78bfa,#60a5fa)', color: '#fff', border: 'none', fontSize: '1rem' }}>
                  Shop Now <i className="fas fa-arrow-right ms-2"></i>
                </Link>
                <Link to="/about"
                  className="btn fw-semibold px-5 py-3 rounded-pill"
                  style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', fontSize: '1rem' }}>
                  Learn More
                </Link>
              </div>

              {/* trust badges */}
              <div className="d-flex flex-wrap gap-4">
                {[{ icon: 'fa-shield-alt', text: '100% Genuine' },
                  { icon: 'fa-shipping-fast', text: 'Free Shipping' },
                  { icon: 'fa-undo-alt', text: 'Easy Returns' }].map((b, i) => (
                  <div key={i} className="d-flex align-items-center gap-2" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.88rem' }}>
                    <i className={`fas ${b.icon}`} style={{ color: '#a78bfa' }}></i>
                    {b.text}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT — carousel */}
            <motion.div className="col-lg-6"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}>
              <div style={{ position: 'relative' }}>
                {/* glow ring */}
                <div style={{
                  position: 'absolute', inset: '-12px', borderRadius: '24px',
                  background: 'linear-gradient(135deg,rgba(167,139,250,0.3),rgba(96,165,250,0.2))',
                  filter: 'blur(20px)', zIndex: 0,
                }} />
                <div style={{ position: 'relative', zIndex: 1, borderRadius: '20px', overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.5)' }}>
                  <OwlCarousel {...carouselOptions}>
                    {carouselImages.map((src, i) => (
                      <div key={i}>
                        <img src={src} alt={`slide-${i}`}
                          style={{ height: '480px', width: '100%', objectFit: 'cover', display: 'block' }} />
                      </div>
                    ))}
                  </OwlCarousel>
                </div>

                {/* floating card */}
                <div className="position-absolute bg-white rounded-4 px-4 py-3 shadow-lg d-flex align-items-center gap-3"
                  style={{ bottom: '24px', left: '-20px', zIndex: 2, minWidth: '180px' }}>
                  <div className="d-flex align-items-center justify-content-center rounded-circle"
                    style={{ width: 44, height: 44, background: 'linear-gradient(135deg,#a78bfa,#60a5fa)' }}>
                    <i className="fas fa-fire text-white"></i>
                  </div>
                  <div>
                    <div className="fw-bold" style={{ fontSize: '0.9rem' }}>Trending Now</div>
                    <div className="text-muted" style={{ fontSize: '0.78rem' }}>500+ new arrivals</div>
                  </div>
                </div>

                {/* rating card */}
                <div className="position-absolute bg-white rounded-4 px-3 py-2 shadow-lg"
                  style={{ top: '24px', right: '-16px', zIndex: 2 }}>
                  <div className="d-flex align-items-center gap-2">
                    <i className="fas fa-star text-warning"></i>
                    <span className="fw-bold">4.9</span>
                    <span className="text-muted small">/ 5.0</span>
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.72rem' }}>10K+ Reviews</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* bottom wave */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', lineHeight: 0 }}>
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '60px' }}>
            <path d="M0,40 C480,80 960,0 1440,40 L1440,60 L0,60 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* ── CATEGORY STRIP ── */}
      <section className="py-4 bg-white shadow-sm" style={{ position: 'relative', zIndex: 10 }}>
        <div className="container">
          <div className="row g-3 justify-content-center">
            {categories.map((cat, i) => (
              <motion.div key={i} className="col-4 col-sm-2"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}>
                <Link to={cat.link} className="text-decoration-none">
                  <div className="text-center p-3 rounded-4 h-100"
                    style={{ transition: 'all .2s', cursor: 'pointer', border: '1px solid #f0f0f0' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg,#ede9fe,#dbeafe)'; e.currentTarget.style.borderColor = '#a78bfa'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = ''; e.currentTarget.style.borderColor = '#f0f0f0'; }}>
                    <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-2"
                      style={{ width: 48, height: 48, background: 'linear-gradient(135deg,#ede9fe,#dbeafe)' }}>
                      <i className={`fas ${cat.icon}`} style={{ color: '#7c3aed' }}></i>
                    </div>
                    <div className="fw-semibold" style={{ fontSize: '0.8rem', color: '#374151' }}>{cat.label}</div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <About />
      <Features />
      <Product />
      <BestSeller />
      <Facts />

      {/* ── BRANDS STRIP ── */}
      <section className="py-5 bg-white">
        <div className="container">
          <motion.div className="text-center mb-4"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <p className="text-uppercase fw-semibold mb-1" style={{ color: '#a78bfa', letterSpacing: '2px', fontSize: '0.8rem' }}>Trusted By</p>
            <h2 className="fw-bold" style={{ fontSize: '1.8rem' }}>Our Brand Partners</h2>
          </motion.div>
          <div className="d-flex flex-wrap justify-content-center align-items-center gap-4">
            {['Nike', 'Adidas', 'Zara', 'H&M', 'Puma', 'Levi\'s'].map((brand, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.07 }}
                className="px-4 py-3 rounded-4 fw-bold"
                style={{
                  fontSize: '1.1rem', color: '#6b7280', border: '1.5px solid #e5e7eb',
                  letterSpacing: '1px', transition: 'all .2s', cursor: 'default',
                }}
                whileHover={{ borderColor: '#a78bfa', color: '#7c3aed', scale: 1.05 }}>
                {brand}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)' }}>
        <div className="container">
          <motion.div className="row justify-content-center"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="col-lg-6 text-center text-white">
              <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
                style={{ background: 'rgba(167,139,250,0.2)', color: '#c4b5fd', border: '1px solid rgba(167,139,250,0.3)', letterSpacing: '1.5px', fontSize: '0.75rem' }}>
                STAY IN THE LOOP
              </span>
              <h2 className="fw-bold mb-2" style={{ fontSize: '2rem' }}>Get Exclusive Deals</h2>
              <p className="mb-4 opacity-75">Subscribe to our newsletter and be the first to know about new arrivals, sales, and style tips.</p>
              <div className="d-flex gap-2 justify-content-center">
                <input type="email" placeholder="Enter your email address"
                  className="form-control rounded-pill px-4"
                  style={{ maxWidth: '320px', border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff', outline: 'none' }} />
                <button className="btn fw-semibold px-4 rounded-pill"
                  style={{ background: 'linear-gradient(90deg,#a78bfa,#60a5fa)', color: '#fff', border: 'none', whiteSpace: 'nowrap' }}>
                  Subscribe <i className="fas fa-paper-plane ms-1"></i>
                </button>
              </div>
              <p className="mt-3 opacity-50" style={{ fontSize: '0.78rem' }}>No spam, unsubscribe anytime.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <Testimonials />
    </>
  )
}
