import React from 'react'
import { NavLink } from 'react-router-dom'

const links = [
    { to: "/",                      icon: "fa-home",         label: "Home" },
    { to: "/admin/maincategory",    icon: "fa-layer-group",  label: "Main Category" },
    { to: "/admin/subcategory",     icon: "fa-sitemap",      label: "Sub Category" },
    { to: "/admin/brand",           icon: "fa-tag",          label: "Brand" },
    { to: "/admin/product",         icon: "fa-box-open",     label: "Product" },
    { to: "/admin/testimonials",    icon: "fa-star",         label: "Testimonials" },
    { to: "/admin/trendytreverse",  icon: "fa-envelope",     label: "TrendyTreverse" },
    { to: "/admin/user",            icon: "fa-users",        label: "Users" },
    { to: "/admin/checkouts",       icon: "fa-shopping-bag", label: "Checkouts" },
    { to: "/admin/contactus",       icon: "fa-phone-alt",    label: "Contact Us" },
]

export default function Sidebar() {
    return (
        <div style={styles.sidebar}>
            <div style={styles.brand}>
                <i className="fa fa-store" style={{ marginRight: 10 }} />
                Admin Panel
            </div>
            <nav style={styles.nav}>
                {links.map(({ to, icon, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === "/"}
                        style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.active : {}) })}
                    >
                        <i className={`fas ${icon}`} style={styles.icon} />
                        {label}
                    </NavLink>
                ))}
            </nav>
        </div>
    )
}

const styles = {
    sidebar: {
        width: 240,
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '2px 0 12px rgba(0,0,0,0.3)',
    },
    brand: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 700,
        padding: '24px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        letterSpacing: 1,
    },
    nav: {
        display: 'flex',
        flexDirection: 'column',
        padding: '12px 0',
    },
    link: {
        display: 'flex',
        alignItems: 'center',
        color: 'rgba(255,255,255,0.65)',
        textDecoration: 'none',
        padding: '11px 20px',
        fontSize: 14,
        fontWeight: 500,
        borderLeft: '3px solid transparent',
        transition: 'all 0.2s',
    },
    active: {
        color: '#fff',
        background: 'rgba(255,255,255,0.08)',
        borderLeft: '3px solid #e94560',
    },
    icon: {
        width: 20,
        marginRight: 12,
        fontSize: 14,
        opacity: 0.85,
    },
}
