import React from 'react'
import { Link } from 'react-router-dom'

const stats = [
    { count: '10K+', label: 'Happy Customers', icon: 'fa-users' },
    { count: '500+', label: 'Products', icon: 'fa-tshirt' },
    { count: '50+', label: 'Top Brands', icon: 'fa-award' },
    { count: '5+', label: 'Years Experience', icon: 'fa-calendar-check' },
]

const values = [
    { icon: 'fa-shipping-fast', title: 'Free Shipping', desc: 'On all orders above ₹499', color: '#4f46e5' },
    { icon: 'fa-shield-alt', title: '100% Genuine', desc: 'Certified authentic products', color: '#0891b2' },
    { icon: 'fa-undo-alt', title: '14-Day Returns', desc: 'Hassle-free refund policy', color: '#059669' },
    { icon: 'fa-headset', title: '24/7 Support', desc: 'Always here to help you', color: '#d97706' },
    { icon: 'fa-lock', title: 'Secure Payment', desc: '100% safe transactions', color: '#7c3aed' },
    { icon: 'fa-bolt', title: 'Fast Delivery', desc: 'Delivered within 3–5 days', color: '#dc2626' },
]

const team = [
    { name: 'Arjun Mehta', role: 'Founder & CEO', img: 'img/testimonial-1.jpg' },
    { name: 'Priya Sharma', role: 'Head of Design', img: 'img/testimonial-2.jpg' },
    { name: 'Rohan Patel', role: 'Marketing Lead', img: 'img/testimonial-3.jpg' },
]

export default function About() {
    return (
        <>
            {/* ── Hero / Intro ── */}
            <section style={{ background: 'linear-gradient(135deg,#f0f4ff 0%,#faf5ff 100%)' }} className="py-5">
                <div className="container py-4">
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-6">
                            <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
                                style={{ background: '#ede9fe', color: '#6d28d9', fontSize: '0.8rem', letterSpacing: '1px' }}>
                                <i className="fas fa-store me-2"></i>ABOUT US
                            </span>
                            <h1 className="fw-bold mb-3" style={{ fontSize: 'clamp(2rem,4vw,2.8rem)', lineHeight: 1.2 }}>
                                Your Destination for<br />
                                <span style={{ color: '#4f46e5' }}>Trendy</span> Fashion &amp; Lifestyle
                            </h1>
                            <p className="text-muted mb-4" style={{ lineHeight: 1.9, fontSize: '1.05rem' }}>
                                At <strong>Trendy Traverse</strong>, fashion is more than clothing — it's a statement.
                                We curate the finest apparel and accessories, bringing you the latest trends at
                                unbeatable prices. Our mission is to make premium fashion accessible to everyone.
                            </p>
                            <div className="d-flex flex-wrap gap-3">
                                <Link to="/shop" className="btn btn-primary px-4 py-2 rounded-pill fw-semibold">
                                    Shop Now <i className="fas fa-arrow-right ms-2"></i>
                                </Link>
                                <Link to="/contact" className="btn btn-outline-primary px-4 py-2 rounded-pill fw-semibold">
                                    Contact Us
                                </Link>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="position-relative">
                                <img src="img/banner.jpg" alt="About Trendy Traverse"
                                    className="img-fluid rounded-4 w-100"
                                    style={{ objectFit: 'cover', maxHeight: '420px', boxShadow: '0 20px 60px rgba(79,70,229,0.15)' }} />
                                {/* floating badge */}
                                <div className="position-absolute bottom-0 start-0 m-3 bg-white rounded-4 px-4 py-3 shadow"
                                    style={{ borderLeft: '4px solid #4f46e5' }}>
                                    <h4 className="fw-bold mb-0" style={{ color: '#4f46e5' }}>5+ Years</h4>
                                    <small className="text-muted">of Trusted Fashion</small>
                                </div>
                                {/* floating rating */}
                                <div className="position-absolute top-0 end-0 m-3 bg-white rounded-4 px-3 py-2 shadow d-flex align-items-center gap-2">
                                    <i className="fas fa-star text-warning"></i>
                                    <span className="fw-bold">4.9</span>
                                    <small className="text-muted">Rating</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Stats Bar ── */}
            <section className="py-4" style={{ background: '#4f46e5' }}>
                <div className="container">
                    <div className="row g-3 text-white text-center">
                        {stats.map((s, i) => (
                            <div className="col-6 col-md-3" key={i}>
                                <i className={`fas ${s.icon} fa-2x mb-2 opacity-75`}></i>
                                <h3 className="fw-bold mb-0">{s.count}</h3>
                                <small className="opacity-75">{s.label}</small>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Mission & Vision ── */}
            <section className="py-5 bg-white">
                <div className="container py-3">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold">Our Mission &amp; Vision</h2>
                        <p className="text-muted mx-auto" style={{ maxWidth: '500px' }}>
                            Driven by passion, guided by purpose — here's what keeps us moving forward.
                        </p>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-6">
                            <div className="h-100 rounded-4 p-4 p-lg-5"
                                style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff' }}>
                                <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
                                    style={{ width: 56, height: 56, background: 'rgba(255,255,255,0.2)' }}>
                                    <i className="fas fa-bullseye fa-lg"></i>
                                </div>
                                <h4 className="fw-bold mb-3">Our Mission</h4>
                                <p className="mb-0" style={{ lineHeight: 1.8, opacity: 0.9 }}>
                                    To democratize fashion by offering premium, trend-forward clothing and accessories
                                    that empower every individual to express their unique style — without breaking the bank.
                                </p>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="h-100 rounded-4 p-4 p-lg-5 border"
                                style={{ background: '#fafafa' }}>
                                <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
                                    style={{ width: 56, height: 56, background: '#ede9fe' }}>
                                    <i className="fas fa-eye fa-lg" style={{ color: '#4f46e5' }}></i>
                                </div>
                                <h4 className="fw-bold mb-3">Our Vision</h4>
                                <p className="text-muted mb-0" style={{ lineHeight: 1.8 }}>
                                    To become India's most loved fashion destination — a place where style meets
                                    sustainability, and every customer feels seen, valued, and inspired to dress
                                    their best every single day.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Why Choose Us ── */}
            <section className="py-5" style={{ background: '#f8f9ff' }}>
                <div className="container py-3">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold">Why Choose Us</h2>
                        <p className="text-muted">Everything you need for a seamless shopping experience.</p>
                    </div>
                    <div className="row g-4">
                        {values.map((v, i) => (
                            <div className="col-sm-6 col-lg-4" key={i}>
                                <div className="bg-white rounded-4 p-4 h-100 d-flex align-items-start gap-3 shadow-sm"
                                    style={{ transition: 'transform .2s, box-shadow .2s', cursor: 'default' }}
                                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.10)' }}
                                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '' }}>
                                    <div className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-3"
                                        style={{ width: 52, height: 52, background: v.color + '18' }}>
                                        <i className={`fas ${v.icon}`} style={{ color: v.color, fontSize: '1.3rem' }}></i>
                                    </div>
                                    <div>
                                        <h6 className="fw-bold mb-1">{v.title}</h6>
                                        <p className="text-muted mb-0 small">{v.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Meet the Team ── */}
            <section className="py-5 bg-white">
                <div className="container py-3">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold">Meet the Team</h2>
                        <p className="text-muted">The passionate people behind Trendy Traverse.</p>
                    </div>
                    <div className="row g-4 justify-content-center">
                        {team.map((member, i) => (
                            <div className="col-sm-6 col-lg-4" key={i}>
                                <div className="text-center rounded-4 p-4 shadow-sm bg-white border h-100"
                                    style={{ transition: 'transform .2s' }}
                                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                                    <div className="position-relative d-inline-block mb-3">
                                        <img src={member.img} alt={member.name}
                                            className="rounded-circle object-fit-cover"
                                            style={{ width: 100, height: 100, border: '4px solid #ede9fe' }}
                                            onError={e => { e.target.src = 'img/testimonial-1.jpg' }} />
                                        <span className="position-absolute bottom-0 end-0 bg-success rounded-circle border border-white"
                                            style={{ width: 16, height: 16 }}></span>
                                    </div>
                                    <h5 className="fw-bold mb-1">{member.name}</h5>
                                    <p className="text-muted small mb-3">{member.role}</p>
                                    <div className="d-flex justify-content-center gap-2">
                                        {['fa-linkedin-in', 'fa-twitter', 'fa-instagram'].map((icon, j) => (
                                            <a key={j} href="#!" className="d-inline-flex align-items-center justify-content-center rounded-circle"
                                                style={{ width: 34, height: 34, background: '#f0f4ff', color: '#4f46e5', textDecoration: 'none' }}>
                                                <i className={`fab ${icon} small`}></i>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA Banner ── */}
            <section className="py-5" style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
                <div className="container text-center text-white py-3">
                    <h2 className="fw-bold mb-3">Ready to Elevate Your Style?</h2>
                    <p className="mb-4 opacity-75">Join thousands of happy customers and discover your next favourite look.</p>
                    <Link to="/shop" className="btn btn-light fw-semibold px-5 py-2 rounded-pill"
                        style={{ color: '#4f46e5' }}>
                        Shop Now <i className="fas fa-arrow-right ms-2"></i>
                    </Link>
                </div>
            </section>
        </>
    )
}
