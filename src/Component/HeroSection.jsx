import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const pageConfig = {
    About:      { icon: 'fa-users',          subtitle: 'Learn more about who we are and what we stand for' },
    Shop:       { icon: 'fa-shopping-bag',   subtitle: 'Browse our latest collection of trending products' },
    Contact:    { icon: 'fa-envelope',       subtitle: 'We\'d love to hear from you — get in touch with us' },
    Wishlist:   { icon: 'fa-heart',          subtitle: 'Your saved favourites, all in one place' },
    Cart:       { icon: 'fa-shopping-cart',  subtitle: 'Review your selected items before checkout' },
    Checkout:   { icon: 'fa-credit-card',    subtitle: 'Complete your purchase securely' },
    Orders:     { icon: 'fa-box-open',       subtitle: 'Track and manage all your orders' },
    Testimonial:{ icon: 'fa-star',           subtitle: 'See what our happy customers are saying' },
    Features:   { icon: 'fa-gem',            subtitle: 'Discover what makes Trendy Traverse special' },
    Profile:    { icon: 'fa-user-circle',    subtitle: 'Manage your personal information and account settings' },
    Login:      { icon: 'fa-sign-in-alt',    subtitle: 'Sign in to access your account and orders' },
    Register:   { icon: 'fa-user-plus',      subtitle: 'Create your Trendy Traverse account today' },
}

export default function HeroSection({ title }) {
    const config = pageConfig[title] || { icon: 'fa-home', subtitle: 'Welcome to Trendy Traverse' }

    return (
        <div className="container-fluid page-header" style={{ paddingTop: '80px', paddingBottom: '80px', position: 'relative', overflow: 'hidden' }}>

            {/* decorative blurred circles */}
            <div style={{
                position: 'absolute', top: '-60px', left: '-60px',
                width: '300px', height: '300px', borderRadius: '50%',
                background: 'rgba(255,255,255,0.05)', pointerEvents: 'none'
            }} />
            <div style={{
                position: 'absolute', bottom: '-80px', right: '-40px',
                width: '350px', height: '350px', borderRadius: '50%',
                background: 'rgba(255,255,255,0.04)', pointerEvents: 'none'
            }} />

            <div className="container text-center position-relative">
                {/* icon badge */}
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, type: 'spring' }}
                    className="d-inline-flex align-items-center justify-content-center rounded-circle bg-white bg-opacity-10 mb-3"
                    style={{ width: '64px', height: '64px' }}>
                    <i className={`fas ${config.icon} text-white fs-4`}></i>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-white display-5 fw-bold mb-2">{title}</motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-white-50 mb-4" style={{ fontSize: '1rem', maxWidth: '480px', margin: '0 auto 1.2rem' }}>
                    {config.subtitle}
                </motion.p>

                <motion.nav
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    aria-label="breadcrumb">
                    <ol className="breadcrumb justify-content-center mb-0"
                        style={{ background: 'rgba(255,255,255,0.08)', display: 'inline-flex', borderRadius: '50px', padding: '6px 20px' }}>
                        <li className="breadcrumb-item">
                            <Link to="/" className="text-white text-decoration-none">
                                <i className="fas fa-home me-1"></i>Home
                            </Link>
                        </li>
                        <li className="breadcrumb-item active text-white-50" aria-current="page">
                            {title}
                        </li>
                    </ol>
                </motion.nav>
            </div>

            {/* bottom wave */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', lineHeight: 0 }}>
                <svg viewBox="0 0 1440 50" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '50px' }}>
                    <path d="M0,30 C360,60 1080,0 1440,30 L1440,50 L0,50 Z" fill="#ffffff" />
                </svg>
            </div>
        </div>
    )
}
