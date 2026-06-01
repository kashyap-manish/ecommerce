import React, { useEffect, useState, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getTestimonial } from '../Redux/ActionCreators/TestimonialActionCreators'

const reviews = [
    "Absolutely love the quality! The fabric feels premium and the fit is perfect. Will definitely shop again.",
    "Fast delivery and the product was exactly as shown. Trendy Traverse never disappoints!",
    "Great collection and amazing customer support. Got my refund processed within 2 days.",
    "The styles are so trendy and unique. I always get compliments when I wear their outfits.",
    "Best online fashion store I've used. Packaging was neat and the product was genuine.",
]
const professions = ["Fashion Blogger", "Lifestyle Influencer", "Regular Customer", "Style Enthusiast", "Verified Buyer"]

function StarRating() {
    return (
        <div className="d-flex gap-1">
            {[1,2,3,4,5].map(i => <i key={i} className="fas fa-star small text-warning"></i>)}
        </div>
    )
}

export default function Testimonials() {
    const dispatch = useDispatch()
    const testimonials = useSelector(state => state.TestimonialStateData) || []
    const [current, setCurrent] = useState(0)
    const timerRef = useRef(null)

    useEffect(() => { dispatch(getTestimonial()) }, [dispatch])

    const active = testimonials.filter(t => t.active)
    const items = active.length > 0 ? active : reviews.map((r, i) => ({
        id: i, name: 'Happy Customer', pic: null, review: r, profession: professions[i]
    }))

    const total = items.length

    const goTo = (idx) => {
        setCurrent((idx + total) % total)
    }

    useEffect(() => {
        timerRef.current = setInterval(() => setCurrent(p => (p + 1) % total), 3500)
        return () => clearInterval(timerRef.current)
    }, [total])

    const getVisible = () => {
        const prev = (current - 1 + total) % total
        const next = (current + 1) % total
        return [prev, current, next]
    }

    const [prev, cur, next] = getVisible()

    return (
        <div className="container-fluid py-5" style={{ background: 'linear-gradient(135deg, #f8f9ff 0%, #eef2ff 100%)' }}>
            <div className="container py-4">

                {/* Header */}
                <div className="text-center mb-5">
                    <span className="badge bg-secondary bg-opacity-10 text-primary px-3 py-2 rounded-pill fw-semibold mb-2 d-inline-block">
                        Testimonials
                    </span>
                    <h2 className="fw-bold mb-2">What Our Customers Say</h2>
                    <p className="text-muted mx-auto" style={{ maxWidth: '480px' }}>
                        Real reviews from real shoppers — see why thousands trust Trendy Traverse.
                    </p>
                </div>

                {/* Stats */}
                <div className="d-flex flex-wrap justify-content-center gap-4 mb-5">
                    {[
                        { value: '4.9', label: 'Average Rating', icon: 'fa-star' },
                        { value: '10K+', label: 'Happy Customers', icon: 'fa-users' },
                        { value: '98%', label: 'Satisfaction Rate', icon: 'fa-thumbs-up' },
                    ].map((s, i) => (
                        <div key={i} className="d-flex align-items-center gap-3 bg-white rounded-4 px-4 py-3 shadow-sm">
                            <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10"
                                style={{ width: 48, height: 48 }}>
                                <i className={`fas ${s.icon} text-primary`}></i>
                            </div>
                            <div>
                                <h5 className="fw-bold mb-0">{s.value}</h5>
                                <small className="text-muted">{s.label}</small>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Slider */}
                <div className="position-relative" style={{ overflow: 'hidden' }}>
                    <div className="d-flex align-items-center justify-content-center gap-3 flex-wrap flex-md-nowrap">

                        {/* Prev card */}
                        <div className="d-none d-md-block" style={{ flex: '0 0 28%', opacity: 0.45, transform: 'scale(0.92)', transition: 'all 0.4s', cursor: 'pointer' }}
                            onClick={() => goTo(current - 1)}>
                            <TestimonialCard item={items[prev]} index={prev} />
                        </div>

                        {/* Active card */}
                        <div style={{ flex: '0 0 100%', maxWidth: 480, transform: 'scale(1)', transition: 'all 0.4s', zIndex: 2 }}>
                            <TestimonialCard item={items[cur]} index={cur} active />
                        </div>

                        {/* Next card */}
                        <div className="d-none d-md-block" style={{ flex: '0 0 28%', opacity: 0.45, transform: 'scale(0.92)', transition: 'all 0.4s', cursor: 'pointer' }}
                            onClick={() => goTo(current + 1)}>
                            <TestimonialCard item={items[next]} index={next} />
                        </div>
                    </div>

                    {/* Arrows */}
                    <button onClick={() => goTo(current - 1)} style={arrowStyle('left')}>&#8249;</button>
                    <button onClick={() => goTo(current + 1)} style={arrowStyle('right')}>&#8250;</button>
                </div>

                {/* Dots */}
                <div className="d-flex justify-content-center gap-2 mt-4">
                    {items.map((_, i) => (
                        <button key={i} onClick={() => goTo(i)} style={{
                            width: i === current ? 24 : 8, height: 8,
                            borderRadius: 4, border: 'none', cursor: 'pointer',
                            background: i === current ? '#0d6efd' : '#cbd5e1',
                            transition: 'all 0.3s', padding: 0
                        }} />
                    ))}
                </div>
            </div>
        </div>
    )
}

function TestimonialCard({ item, index, active }) {
    const review = item.review || reviews[index % reviews.length]
    const profession = item.profession || professions[index % professions.length]
    return (
        <div className="bg-white rounded-4 p-4 shadow-sm h-100" style={{
            boxShadow: active ? '0 12px 40px rgba(13,110,253,0.13)' : '',
            border: active ? '1.5px solid #e0e7ff' : '1.5px solid transparent',
            transition: 'all 0.3s'
        }}>
            <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10 mb-3"
                style={{ width: 40, height: 40 }}>
                <i className="fas fa-quote-left text-primary small"></i>
            </div>
            <StarRating />
            <p className="text-muted my-3" style={{ fontSize: '0.92rem', lineHeight: 1.7, minHeight: 80 }}>
                "{review}"
            </p>
            <div className="border-top pt-3 d-flex align-items-center gap-3">
                {item.pic ? (
                    <img src={`${process.env.REACT_APP_SERVER}${item.pic}`} alt={item.name}
                        className="rounded-circle object-fit-cover border border-2 border-primary"
                        style={{ width: 52, height: 52 }}
                        onError={e => { e.target.src = 'img/testimonial-1.jpg' }} />
                ) : (
                    <div className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center border border-2 border-primary"
                        style={{ width: 52, height: 52, fontSize: 20, color: '#0d6efd' }}>
                        <i className="fas fa-user"></i>
                    </div>
                )}
                <div>
                    <h6 className="fw-bold mb-0">{item.name}</h6>
                    <small className="text-muted">{profession}</small>
                </div>
                <div className="ms-auto">
                    <span className="badge bg-success bg-opacity-10 text-success small">
                        <i className="fas fa-check-circle me-1"></i>Verified
                    </span>
                </div>
            </div>
        </div>
    )
}

function arrowStyle(side) {
    return {
        position: 'absolute', top: '50%', transform: 'translateY(-50%)',
        [side]: 0, zIndex: 10,
        width: 40, height: 40, borderRadius: '50%',
        background: '#fff', border: '1.5px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
        fontSize: 24, lineHeight: 1, cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#0d6efd'
    }
}
