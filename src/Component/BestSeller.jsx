import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const products = [
  { id: 1, name: 'Casual T-Shirt',     price: '29.99', rating: 4, img: 'img/best-product-1.jpg', tag: 'Hot',  tagColor: '#ef4444' },
  { id: 2, name: 'Running Sneakers',   price: '59.99', rating: 5, img: 'img/best-product-2.jpg', tag: 'New',  tagColor: '#8b5cf6' },
  { id: 3, name: 'Perfume Bottle',     price: '45.00', rating: 4, img: 'img/best-product-3.jpg', tag: 'Sale', tagColor: '#f59e0b' },
  { id: 4, name: 'Sport Shoes',        price: '49.99', rating: 4, img: 'img/best-product-4.jpg', tag: 'Hot',  tagColor: '#ef4444' },
  { id: 5, name: 'Leather Handbag',    price: '79.99', rating: 5, img: 'img/best-product-5.jpg', tag: 'New',  tagColor: '#8b5cf6' },
  { id: 6, name: 'Instant Camera',     price: '89.99', rating: 4, img: 'img/best-product-6.jpg', tag: 'Sale', tagColor: '#f59e0b' },
]

function Stars({ count }) {
  return (
    <div className="d-flex gap-1">
      {[1, 2, 3, 4, 5].map(i => (
        <i key={i} className={`fas fa-star`}
          style={{ fontSize: '0.72rem', color: i <= count ? '#f59e0b' : '#e5e7eb' }} />
      ))}
    </div>
  )
}

function Card({ p }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="rounded-4 overflow-hidden bg-white h-100"
      style={{
        boxShadow: hovered ? '0 20px 50px rgba(0,0,0,0.13)' : '0 2px 16px rgba(0,0,0,0.07)',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'all .25s ease',
        border: '1px solid #f0f0f0',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image area */}
      <div className="position-relative" style={{ background: '#f8f9ff', padding: '24px 24px 0' }}>
        {/* Tag ribbon */}
        <span className="position-absolute top-0 start-0 m-3 badge rounded-pill px-3 py-1 fw-semibold"
          style={{ background: p.tagColor, color: '#fff', fontSize: '0.72rem', letterSpacing: '0.5px' }}>
          {p.tag}
        </span>

        {/* Wishlist btn */}
        <button className="position-absolute top-0 end-0 m-3 border-0 rounded-circle d-flex align-items-center justify-content-center"
          style={{
            width: 34, height: 34,
            background: hovered ? '#fee2e2' : '#fff',
            color: hovered ? '#ef4444' : '#9ca3af',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            transition: 'all .2s',
          }}>
          <i className="fas fa-heart" style={{ fontSize: '0.8rem' }}></i>
        </button>

        {/* Product image — circular with glow */}
        <div className="mx-auto d-flex align-items-center justify-content-center"
          style={{
            width: 140, height: 140, borderRadius: '50%',
            background: '#fff',
            boxShadow: hovered ? `0 0 0 8px ${p.tagColor}22, 0 8px 30px rgba(0,0,0,0.12)` : '0 4px 20px rgba(0,0,0,0.08)',
            transition: 'box-shadow .25s',
            overflow: 'hidden',
          }}>
          <img src={p.img} alt={p.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transform: hovered ? 'scale(1.08)' : 'scale(1)', transition: 'transform .3s' }} />
        </div>

        {/* Curved divider */}
        <svg viewBox="0 0 400 30" preserveAspectRatio="none"
          style={{ display: 'block', width: '100%', height: '30px', marginTop: '16px' }}>
          <path d="M0,0 Q200,30 400,0 L400,30 L0,30 Z" fill="#ffffff" />
        </svg>
      </div>

      {/* Content */}
      <div className="px-4 pb-4">
        <div className="d-flex align-items-start justify-content-between mb-1">
          <h6 className="fw-bold mb-0" style={{ color: '#1f2937', fontSize: '0.97rem' }}>{p.name}</h6>
        </div>

        <Stars count={p.rating} />

        <div className="d-flex align-items-center justify-content-between mt-3">
          <div>
            <span className="fw-bold" style={{ fontSize: '1.25rem', color: '#1f2937' }}>${p.price}</span>
            <span className="text-muted ms-1" style={{ fontSize: '0.78rem', textDecoration: 'line-through' }}>
              ${(parseFloat(p.price) + 1.5).toFixed(2)}
            </span>
          </div>
          <button className="btn btn-sm rounded-pill px-3 fw-semibold d-flex align-items-center gap-2"
            style={{
              background: hovered ? 'linear-gradient(135deg,#a78bfa,#60a5fa)' : 'linear-gradient(135deg,#7c3aed,#2563eb)',
              color: '#fff', border: 'none', fontSize: '0.8rem',
              boxShadow: '0 4px 14px rgba(124,58,237,0.35)',
              transition: 'all .2s',
            }}>
            <i className="fas fa-shopping-cart" style={{ fontSize: '0.75rem' }}></i>
            Add
          </button>
        </div>
      </div>
    </div>
  )
}

export default function BestSeller() {
  return (
    <section style={{ background: 'linear-gradient(180deg, #f8f9ff 0%, #ffffff 100%)' }} className="py-5">
      <div className="container py-4">

        {/* Header */}
        <div className="text-center mb-5">
          <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
            style={{ background: '#ede9fe', color: '#7c3aed', fontSize: '0.78rem', letterSpacing: '1.5px' }}>
            ⭐ TOP PICKS
          </span>
          <h2 className="fw-bold mb-2" style={{ fontSize: 'clamp(1.8rem,4vw,2.4rem)', color: '#1f2937' }}>
            Bestseller Products
          </h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '460px', lineHeight: 1.7 }}>
            Handpicked favourites loved by thousands of happy customers every week.
          </p>
        </div>

        {/* Cards grid */}
        <div className="row g-4">
          {products.map((p, i) => (
            <motion.div key={p.id} className="col-sm-6 col-lg-4"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}>
              <Card p={p} />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-5">
          <Link to="/shop"
            className="btn fw-semibold px-5 py-3 rounded-pill"
            style={{
              background: 'linear-gradient(135deg,#7c3aed,#2563eb)',
              color: '#fff', border: 'none',
              boxShadow: '0 8px 24px rgba(124,58,237,0.3)',
              fontSize: '1rem',
            }}>
            View All Products <i className="fas fa-arrow-right ms-2"></i>
          </Link>
        </div>
      </div>
    </section>
  )
}
