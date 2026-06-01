import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import HeroSection from '../../HeroSection'
import Sidebar from '../../Sidebar'
import { getProduct } from '../../../Redux/ActionCreators/ProductActionCreators'
import { getMaincategory } from '../../../Redux/ActionCreators/MaincategoryActionCreators'
import { getCheckout } from '../../../Redux/ActionCreators/CheckoutActionCreators'
import { getContactUs } from '../../../Redux/ActionCreators/ContactUsActionCreators'
import { getTestimonial } from '../../../Redux/ActionCreators/TestimonialActionCreators'
import { getBrand } from '../../../Redux/ActionCreators/BrandActionCreators'

export default function AdminHome() {
    const dispatch = useDispatch()
    const [user, setUser] = useState(null)

    const products    = useSelector(s => s.ProductStateData)    || []
    const orders      = useSelector(s => s.CheckoutStateData)   || []
    const messages    = useSelector(s => s.ContactUsStateData)  || []

    useEffect(() => {
        dispatch(getProduct())
        dispatch(getMaincategory())
        dispatch(getCheckout())
        dispatch(getContactUs())
        dispatch(getTestimonial())
        dispatch(getBrand())

        const userId = localStorage.getItem('userid')
        if (userId) {
            fetch(`${process.env.REACT_APP_SERVER}/users/${userId}`)
                .then(r => r.json())
                .then(setUser)
                .catch(() => {})
        }
    }, [dispatch])

    const initials = user?.name
        ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
        : '?'

    const stats = [
        { label: 'Products',     value: products.length,     icon: 'fa-box-open',      color: 'primary', link: '/admin/product' },
        { label: 'Orders',       value: orders.length,       icon: 'fa-shopping-bag',  color: 'warning', link: '/admin' },
        { label: 'Messages',     value: messages.length,     icon: 'fa-envelope',      color: 'danger',  link: '/admin' },

    ]

    return (
        <>
            <HeroSection title="Admin" />
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-3">
                        <Sidebar />
                    </div>

                    <div className="col-md-9 py-4">

                        {/* Profile Card */}
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                            <div style={{ height: '80px', background: 'linear-gradient(135deg, #0d6efd, #6610f2)' }} />
                            <div className="card-body pt-0">
                                <div className="d-flex align-items-end gap-3 mt-n4 mb-3">
                                    <div className="d-inline-flex align-items-center justify-content-center rounded-circle border border-4 border-white text-white fw-bold fs-4 flex-shrink-0"
                                        style={{ width: '72px', height: '72px', background: 'linear-gradient(135deg, #0d6efd, #6610f2)' }}>
                                        {initials}
                                    </div>
                                    <div className="pb-1">
                                        <h5 className="fw-bold mb-0">{user?.name || '—'}</h5>
                                        <span className="badge bg-danger bg-opacity-10 text-danger px-2 py-1 rounded-pill small">
                                            <i className="fas fa-shield-alt me-1"></i>
                                            {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Admin'}
                                        </span>
                                    </div>
                                    <div className="ms-auto">
                                        <Link to="/update-profile" className="btn btn-primary btn-sm px-4 rounded-3">
                                            <i className="fas fa-user-edit me-2"></i>Edit Profile
                                        </Link>
                                    </div>
                                </div>

                                <div className="row g-3">
                                    {[
                                        { icon: 'fa-envelope', label: 'Email',    value: user?.email   || '—' },
                                        { icon: 'fa-phone',    label: 'Phone',    value: user?.phone   || '—' },
                                        { icon: 'fa-map-marker-alt', label: 'Address', value: user?.address || 'Not set' },
                                    ].map((item, i) => (
                                        <div className="col-md-4" key={i}>
                                            <div className="d-flex align-items-center gap-2 p-3 rounded-3 bg-light">
                                                <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10 flex-shrink-0"
                                                    style={{ width: '38px', height: '38px' }}>
                                                    <i className={`fas ${item.icon} text-primary small`}></i>
                                                </div>
                                                <div className="overflow-hidden">
                                                    <div className="text-muted" style={{ fontSize: '0.72rem' }}>{item.label}</div>
                                                    <div className="fw-semibold text-truncate small">{item.value}</div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <h6 className="fw-semibold text-muted mb-3">
                            <i className="fas fa-chart-bar me-2 text-primary"></i>Overview
                        </h6>
                        <div className="row g-3">
                            {stats.map((stat, i) => (
                                <div className="col-6 col-md-4" key={i}>
                                    <Link to={stat.link} className="text-decoration-none">
                                        <div className="card border-0 shadow-sm rounded-4 h-100"
                                            style={{ transition: 'transform .2s, box-shadow .2s' }}
                                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.10)' }}
                                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '' }}>
                                            <div className="card-body d-flex align-items-center gap-3 p-3">
                                                <div className={`d-inline-flex align-items-center justify-content-center rounded-circle bg-${stat.color} bg-opacity-10 flex-shrink-0`}
                                                    style={{ width: '52px', height: '52px' }}>
                                                    <i className={`fas ${stat.icon} text-${stat.color} fs-5`}></i>
                                                </div>
                                                <div>
                                                    <h4 className="fw-bold mb-0">{stat.value}</h4>
                                                    <small className="text-muted">{stat.label}</small>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}
