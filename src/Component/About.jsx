import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const stats = [
    { count: '10K+', label: 'Happy Customers', icon: 'fa-users',          color: '#a78bfa', bg: '#ede9fe' },
    { count: '500+', label: 'Products',         icon: 'fa-tshirt',         color: '#60a5fa', bg: '#dbeafe' },
    { count: '50+',  label: 'Top Brands',       icon: 'fa-award',          color: '#34d399', bg: '#d1fae5' },
    { count: '5+',   label: 'Years Experience', icon: 'fa-calendar-check', color: '#f97316', bg: '#ffedd5' },
]

const values = [
    { icon: 'fa-shipping-fast', title: 'Free Shipping',   desc: 'On all orders above ₹499',    color: '#4f46e5' },
    { icon: 'fa-shield-alt',    title: '100% Genuine',    desc: 'Certified authentic products', color: '#0891b2' },
    { icon: 'fa-undo-alt',      title: '14-Day Returns',  desc: 'Hassle-free refund policy',    color: '#059669' },
    { icon: 'fa-headset',       title: '24/7 Support',    desc: 'Always here to help you',      color: '#d97706' },
    { icon: 'fa-lock',          title: 'Secure Payment',  desc: '100% safe transactions',       color: '#7c3aed' },
    { icon: 'fa-bolt',          title: 'Fast Delivery',   desc: 'Delivered within 3–5 days',    color: '#dc2626' },
]

const team = [
    { name: 'Arjun Mehta',  role: 'Founder & CEO',    img: 'img/testimonial-1.jpg' },
    { name: 'Priya Sharma', role: 'Head of Design',   img: 'img/testimonial-2.jpg' },
    { name: 'Rohan Patel',  role: 'Marketing Lead',   img: 'img/testimonial-3.jpg' },
]

const timeline = [
    { year: '2019', title: 'Founded',          desc: 'Trendy Traverse was born with a vision to make premium fashion accessible to all.' },
    { year: '2020', title: 'First 1K Orders',  desc: 'Crossed 1,000 orders within the first year, validating our customer-first approach.' },
    { year: '2022', title: 'Brand Expansion',  desc: 'Partnered with 50+ top brands and launched exclusive in-house collections.' },
    { year: '2024', title: '10K+ Customers',   desc: 'Reached a milestone of 10,000+ happy customers across India.' },
    { year: '2025', title: 'New Collection',   desc: 'Launched our biggest seasonal collection with 500+ new arrivals.' },
]

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.55, delay },
})

export default function About() {
    return (
        <>
            {/* ── Intro ── */}
            <section style={{ background: 'linear-gradient(135deg,#f0f4ff 0%,#faf5ff 100%)' }} className="py-5">
                <div className="container py-4">
                    <div className="row g-5 align-items-center">
                        <motion.div className="col-lg-6" {...fadeUp()}>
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
                                <Link to="/shop" className="btn btn-primary px-4 py-2 rounded-pill fw-semibold"
                                    style={{ background: 'linear-gradient(90deg,#4f46e5,#7c3aed)', border: 'none' }}>
                                    Shop Now <i className="fas fa-arrow-right ms-2"></i>
                                </Link>
                                <Link to="/contact" className="btn btn-outline-primary px-4 py-2 rounded-pill fw-semibold">
                                    Contact Us
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div className="col-lg-6" {...fadeUp(0.2)}>
                            <div className="position-relative">
                                {/* glow */}
                                <div style={{
                                    position: 'absolute', inset: '-10px', borderRadius: '24px',
                                    background: 'linear-gradient(135deg,rgba(79,70,229,0.15),rgba(124,58,237,0.1))',
                                    filter: 'blur(18px)', zIndex: 0,
                                }} />
                                <img src="img/banner.jpg" alt="About Trendy Traverse"
                                    className="img-fluid rounded-4 w-100 position-relative"
                                    style={{ objectFit: 'cover', maxHeight: '420px', boxShadow: '0 20px 60px rgba(79,70,229,0.18)', zIndex: 1 }} />
                                <div className="position-absolute bottom-0 start-0 m-3 bg-white rounded-4 px-4 py-3 shadow"
                                    style={{ borderLeft: '4px solid #4f46e5', zIndex: 2 }}>
                                    <h4 className="fw-bold mb-0" style={{ color: '#4f46e5' }}>5+ Years</h4>
                                    <small className="text-muted">of Trusted Fashion</small>
                                </div>
                                <div className="position-absolute top-0 end-0 m-3 bg-white rounded-4 px-3 py-2 shadow d-flex align-items-center gap-2"
                                    style={{ zIndex: 2 }}>
                                    <i className="fas fa-star text-warning"></i>
                                    <span className="fw-bold">4.9</span>
                                    <small className="text-muted">Rating</small>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── Stats Bar ── */}
            <section className="py-5" style={{ background: 'linear-gradient(135deg,#0f0c29 0%,#302b63 50%,#24243e 100%)' }}>
                <div className="container">
                    <div className="row g-4 text-center">
                        {stats.map((s, i) => (
                            <motion.div className="col-6 col-md-3" key={i} {...fadeUp(i * 0.1)}>
                                <div className="rounded-4 py-4 px-3 h-100"
                                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}>
                                    <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                                        style={{ width: 56, height: 56, background: s.bg }}>
                                        <i className={`fas ${s.icon}`} style={{ color: s.color, fontSize: '1.2rem' }}></i>
                                    </div>
                                    <h3 className="fw-bold text-white mb-1">{s.count}</h3>
                                    <small className="text-white-50">{s.label}</small>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Mission & Vision ── */}
            <section className="py-5 bg-white">
                <div className="container py-3">
                    <motion.div className="text-center mb-5" {...fadeUp()}>
                        <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
                            style={{ background: '#ede9fe', color: '#6d28d9', fontSize: '0.78rem', letterSpacing: '1.5px' }}>
                            OUR PURPOSE
                        </span>
                        <h2 className="fw-bold">Our Mission &amp; Vision</h2>
                        <p className="text-muted mx-auto" style={{ maxWidth: '500px' }}>
                            Driven by passion, guided by purpose — here's what keeps us moving forward.
                        </p>
                    </motion.div>
                    <div className="row g-4">
                        <motion.div className="col-md-6" {...fadeUp(0.1)}>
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
                        </motion.div>
                        <motion.div className="col-md-6" {...fadeUp(0.2)}>
                            <div className="h-100 rounded-4 p-4 p-lg-5 border" style={{ background: '#fafafa' }}>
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
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── Our Journey Timeline ── */}
            <section className="py-5" style={{ background: '#f8f9ff' }}>
                <div className="container py-3">
                    <motion.div className="text-center mb-5" {...fadeUp()}>
                        <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
                            style={{ background: '#ede9fe', color: '#6d28d9', fontSize: '0.78rem', letterSpacing: '1.5px' }}>
                            SINCE 2019
                        </span>
                        <h2 className="fw-bold">Our Journey</h2>
                        <p className="text-muted mx-auto" style={{ maxWidth: '460px' }}>
                            From a small idea to a thriving fashion community — here's how we got here.
                        </p>
                    </motion.div>

                    <div className="position-relative">
                        {/* vertical line */}
                        <div style={{
                            position: 'absolute', left: '50%', top: 0, bottom: 0,
                            width: '2px', background: 'linear-gradient(to bottom,#4f46e5,#a78bfa)',
                            transform: 'translateX(-50%)', zIndex: 0,
                        }} className="d-none d-md-block" />

                        {timeline.map((item, i) => (
                            <motion.div key={i} className="row g-0 align-items-center mb-4 position-relative"
                                {...fadeUp(i * 0.1)}>
                                {i % 2 === 0 ? (
                                    <>
                                        <div className="col-md-5 text-md-end pe-md-5">
                                            <div className="bg-white rounded-4 p-4 shadow-sm d-inline-block text-start"
                                                style={{ border: '1px solid #ede9fe', maxWidth: '340px' }}>
                                                <h6 className="fw-bold mb-1" style={{ color: '#4f46e5' }}>{item.title}</h6>
                                                <p className="text-muted mb-0 small">{item.desc}</p>
                                            </div>
                                        </div>
                                        <div className="col-md-2 d-flex justify-content-center">
                                            <div className="d-flex align-items-center justify-content-center rounded-circle fw-bold text-white"
                                                style={{ width: 56, height: 56, background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', zIndex: 1, fontSize: '0.8rem', flexShrink: 0 }}>
                                                {item.year}
                                            </div>
                                        </div>
                                        <div className="col-md-5 d-none d-md-block" />
                                    </>
                                ) : (
                                    <>
                                        <div className="col-md-5 d-none d-md-block" />
                                        <div className="col-md-2 d-flex justify-content-center">
                                            <div className="d-flex align-items-center justify-content-center rounded-circle fw-bold text-white"
                                                style={{ width: 56, height: 56, background: 'linear-gradient(135deg,#7c3aed,#a78bfa)', zIndex: 1, fontSize: '0.8rem', flexShrink: 0 }}>
                                                {item.year}
                                            </div>
                                        </div>
                                        <div className="col-md-5 ps-md-5">
                                            <div className="bg-white rounded-4 p-4 shadow-sm d-inline-block"
                                                style={{ border: '1px solid #ede9fe', maxWidth: '340px' }}>
                                                <h6 className="fw-bold mb-1" style={{ color: '#7c3aed' }}>{item.title}</h6>
                                                <p className="text-muted mb-0 small">{item.desc}</p>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Why Choose Us ── */}
            <section className="py-5 bg-white">
                <div className="container py-3">
                    <motion.div className="text-center mb-5" {...fadeUp()}>
                        <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
                            style={{ background: '#ede9fe', color: '#6d28d9', fontSize: '0.78rem', letterSpacing: '1.5px' }}>
                            WHY US
                        </span>
                        <h2 className="fw-bold">Why Choose Us</h2>
                        <p className="text-muted">Everything you need for a seamless shopping experience.</p>
                    </motion.div>
                    <div className="row g-4">
                        {values.map((v, i) => (
                            <motion.div className="col-sm-6 col-lg-4" key={i} {...fadeUp(i * 0.07)}>
                                <div className="bg-white rounded-4 p-4 h-100 d-flex align-items-start gap-3 shadow-sm"
                                    style={{ border: '1px solid #f0f0f0', transition: 'transform .2s, box-shadow .2s' }}
                                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.10)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                                    <div className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-3"
                                        style={{ width: 52, height: 52, background: v.color + '18' }}>
                                        <i className={`fas ${v.icon}`} style={{ color: v.color, fontSize: '1.3rem' }}></i>
                                    </div>
                                    <div>
                                        <h6 className="fw-bold mb-1">{v.title}</h6>
                                        <p className="text-muted mb-0 small">{v.desc}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Meet the Team ── */}
            <section className="py-5" style={{ background: '#f8f9ff' }}>
                <div className="container py-3">
                    <motion.div className="text-center mb-5" {...fadeUp()}>
                        <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
                            style={{ background: '#ede9fe', color: '#6d28d9', fontSize: '0.78rem', letterSpacing: '1.5px' }}>
                            THE TEAM
                        </span>
                        <h2 className="fw-bold">Meet the Team</h2>
                        <p className="text-muted">The passionate people behind Trendy Traverse.</p>
                    </motion.div>
                    <div className="row g-4 justify-content-center">
                        {team.map((member, i) => (
                            <motion.div className="col-sm-6 col-lg-4" key={i} {...fadeUp(i * 0.1)}>
                                <div className="text-center rounded-4 p-4 shadow-sm bg-white h-100"
                                    style={{ border: '1px solid #ede9fe', transition: 'transform .2s, box-shadow .2s' }}
                                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(79,70,229,0.12)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                                    <div className="position-relative d-inline-block mb-3">
                                        <div style={{
                                            position: 'absolute', inset: '-4px', borderRadius: '50%',
                                            background: 'linear-gradient(135deg,#4f46e5,#a78bfa)', zIndex: 0,
                                        }} />
                                        <img src={member.img} alt={member.name}
                                            className="rounded-circle position-relative"
                                            style={{ width: 100, height: 100, objectFit: 'cover', border: '3px solid #fff', zIndex: 1 }}
                                            onError={e => { e.target.src = 'img/testimonial-1.jpg' }} />
                                        <span className="position-absolute bottom-0 end-0 bg-success rounded-circle border border-white"
                                            style={{ width: 16, height: 16, zIndex: 2 }}></span>
                                    </div>
                                    <h5 className="fw-bold mb-1">{member.name}</h5>
                                    <p className="mb-3" style={{ color: '#7c3aed', fontSize: '0.85rem', fontWeight: 600 }}>{member.role}</p>
                                    <div className="d-flex justify-content-center gap-2">
                                        {['fa-linkedin-in', 'fa-twitter', 'fa-instagram'].map((icon, j) => (
                                            <a key={j} href="#!" className="d-inline-flex align-items-center justify-content-center rounded-circle"
                                                style={{ width: 34, height: 34, background: '#f0f4ff', color: '#4f46e5', textDecoration: 'none', transition: 'all .2s' }}
                                                onMouseEnter={e => { e.currentTarget.style.background = '#4f46e5'; e.currentTarget.style.color = '#fff'; }}
                                                onMouseLeave={e => { e.currentTarget.style.background = '#f0f4ff'; e.currentTarget.style.color = '#4f46e5'; }}>
                                                <i className={`fab ${icon} small`}></i>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Customer Quotes Strip ── */}
            <section className="py-5 bg-white">
                <div className="container py-2">
                    <motion.div className="text-center mb-5" {...fadeUp()}>
                        <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
                            style={{ background: '#ede9fe', color: '#6d28d9', fontSize: '0.78rem', letterSpacing: '1.5px' }}>
                            LOVE FROM CUSTOMERS
                        </span>
                        <h2 className="fw-bold">What People Say</h2>
                    </motion.div>
                    <div className="row g-4 justify-content-center">
                        {[
                            { quote: 'Best fashion store I\'ve shopped at! Quality is top-notch and delivery was super fast.', name: 'Sneha R.', stars: 5 },
                            { quote: 'Amazing collection and great prices. Trendy Traverse is my go-to for every occasion!', name: 'Karan M.', stars: 5 },
                            { quote: 'The return process was so smooth. Highly recommend to anyone who loves fashion.', name: 'Divya P.', stars: 5 },
                        ].map((q, i) => (
                            <motion.div className="col-md-4" key={i} {...fadeUp(i * 0.1)}>
                                <div className="rounded-4 p-4 h-100 shadow-sm"
                                    style={{ background: 'linear-gradient(135deg,#f8f4ff,#f0f4ff)', border: '1px solid #ede9fe' }}>
                                    <div className="d-flex gap-1 mb-3">
                                        {Array(q.stars).fill(0).map((_, j) => (
                                            <i key={j} className="fas fa-star" style={{ color: '#f59e0b', fontSize: '0.85rem' }}></i>
                                        ))}
                                    </div>
                                    <p className="text-muted mb-3" style={{ lineHeight: 1.7, fontSize: '0.95rem' }}>
                                        "{q.quote}"
                                    </p>
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white"
                                            style={{ width: 36, height: 36, background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', fontSize: '0.85rem' }}>
                                            {q.name[0]}
                                        </div>
                                        <span className="fw-semibold" style={{ fontSize: '0.9rem' }}>{q.name}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA Banner ── */}
            <section className="py-5" style={{ background: 'linear-gradient(135deg,#0f0c29 0%,#302b63 50%,#24243e 100%)', position: 'relative', overflow: 'hidden' }}>
                {/* blobs */}
                {[{ top: '-80px', left: '-80px' }, { bottom: '-60px', right: '-60px' }].map((b, i) => (
                    <div key={i} style={{
                        position: 'absolute', width: '300px', height: '300px', borderRadius: '50%',
                        background: 'radial-gradient(circle,rgba(167,139,250,0.15),transparent)',
                        pointerEvents: 'none', ...b,
                    }} />
                ))}
                <div className="container text-center text-white py-3 position-relative">
                    <motion.div {...fadeUp()}>
                        <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
                            style={{ background: 'rgba(167,139,250,0.2)', color: '#c4b5fd', border: '1px solid rgba(167,139,250,0.3)', fontSize: '0.78rem', letterSpacing: '1.5px' }}>
                            GET STARTED
                        </span>
                        <h2 className="fw-bold mb-3" style={{ fontSize: 'clamp(1.6rem,4vw,2.4rem)' }}>Ready to Elevate Your Style?</h2>
                        <p className="mb-4 opacity-75" style={{ maxWidth: '460px', margin: '0 auto 1.5rem' }}>
                            Join thousands of happy customers and discover your next favourite look.
                        </p>
                        <div className="d-flex gap-3 justify-content-center flex-wrap">
                            <Link to="/shop" className="btn fw-semibold px-5 py-3 rounded-pill"
                                style={{ background: 'linear-gradient(90deg,#a78bfa,#60a5fa)', color: '#fff', border: 'none' }}>
                                Shop Now <i className="fas fa-arrow-right ms-2"></i>
                            </Link>
                            <Link to="/contact" className="btn fw-semibold px-5 py-3 rounded-pill"
                                style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}>
                                Contact Us
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    )
}
