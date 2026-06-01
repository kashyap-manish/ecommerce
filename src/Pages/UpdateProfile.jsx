import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import HeroSection from '../Component/HeroSection'

export default function UpdateProfile() {
    const navigate = useNavigate()
    const userId = localStorage.getItem('userid')

    const [tab, setTab] = useState('info')
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [alert, setAlert] = useState(null)

    const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })
    const [originalUser, setOriginalUser] = useState({})
    const [image, setImage] = useState(null)
    const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' })
    const [showPass, setShowPass] = useState({ current: false, newPass: false, confirm: false })

    useEffect(() => {
        if (!userId) { navigate('/login'); return }
        fetch(`${process.env.REACT_APP_SERVER}/users/${userId}`)
            .then(r => r.json())
            .then(data => {
                setOriginalUser(data)
                setForm({ name: data.name || '', email: data.email || '', phone: data.phone || '', address: data.address || '' })
                setImage(data.image || null)
                setLoading(false)
            })
            .catch(() => setLoading(false))
    }, [userId, navigate])

    function showAlert(type, msg) {
        setAlert({ type, msg })
        setTimeout(() => setAlert(null), 4000)
    }

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function handleInfoSubmit(e) {
        e.preventDefault()
        setSaving(true)
        try {
            const res = await fetch(`${process.env.REACT_APP_SERVER}/users/${userId}`, {
                method: 'PUT',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ ...originalUser, name: form.name, phone: form.phone, address: form.address, image }),
            })
            if (!res.ok) throw new Error()
            localStorage.setItem('username', form.name)
            showAlert('success', 'Profile updated successfully!')
        } catch {
            showAlert('danger', 'Failed to update profile. Please try again.')
        }
        setSaving(false)
    }

    async function handlePasswordSubmit(e) {
        e.preventDefault()
        if (passwords.newPass !== passwords.confirm) { showAlert('danger', 'New passwords do not match.'); return }
        if (passwords.newPass.length < 6) { showAlert('danger', 'Password must be at least 6 characters.'); return }
        setSaving(true)
        try {
            const check = await fetch(`${process.env.REACT_APP_SERVER}/users/${userId}`)
            const user = await check.json()
            if (user.password !== undefined && user.password !== passwords.current) {
                showAlert('danger', 'Current password is incorrect.')
                setSaving(false)
                return
            }
            const res = await fetch(`${process.env.REACT_APP_SERVER}/users/${userId}`, {
                method: 'PUT',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ ...originalUser, password: passwords.newPass }),
            })
            if (!res.ok) throw new Error()
            setPasswords({ current: '', newPass: '', confirm: '' })
            showAlert('success', 'Password changed successfully!')
        } catch {
            showAlert('danger', 'Failed to change password. Please try again.')
        }
        setSaving(false)
    }

    function handleImageChange(e) {
        const file = e.target.files[0]
        if (!file) return
        if (!file.type.startsWith('image/')) { showAlert('danger', 'Please select a valid image file.'); return }
        const reader = new FileReader()
        reader.onload = (ev) => {
            const img = new Image()
            img.onload = () => {
                const canvas = document.createElement('canvas')
                canvas.width = 100; canvas.height = 100
                canvas.getContext('2d').drawImage(img, 0, 0, 100, 100)
                setImage(canvas.toDataURL('image/jpeg', 0.7))
            }
            img.src = ev.target.result
        }
        reader.readAsDataURL(file)
    }

    const initials = form.name ? form.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) : '?'
    const role = localStorage.getItem('userrole') || 'user'
    const strengthLevel = passwords.newPass.length >= 10 ? 3 : passwords.newPass.length >= 6 ? 2 : passwords.newPass.length > 0 ? 1 : 0
    const strengthInfo = [null, { label: 'Weak', color: '#dc3545' }, { label: 'Medium', color: '#fd7e14' }, { label: 'Strong', color: '#198754' }]

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
            <div className="spinner-border text-primary" role="status" />
        </div>
    )

    return (
        <>
            <HeroSection title="My Profile" />

            <div className="container py-5" style={{ maxWidth: '1100px' }}>

                {alert && (
                    <div className={`alert alert-${alert.type} alert-dismissible d-flex align-items-center gap-2 rounded-4 mb-4 shadow-sm`} role="alert">
                        <i className={`fas ${alert.type === 'success' ? 'fa-check-circle text-success' : 'fa-exclamation-circle text-danger'} fs-5`}></i>
                        <span>{alert.msg}</span>
                        <button type="button" className="btn-close ms-auto" onClick={() => setAlert(null)} />
                    </div>
                )}

                <div className="row g-4">

                    {/* ── Sidebar ── */}
                    <div className="col-lg-3 col-md-4">
                        <div className="card border-0 shadow rounded-4 overflow-hidden h-100">

                            {/* Banner */}
                            <div style={{ height: '90px', background: 'linear-gradient(135deg, #0d6efd 0%, #6610f2 100%)' }} />

                            <div className="card-body text-center px-3 pt-0 pb-4">
                                {/* Avatar */}
                                <div className="position-relative d-inline-block" style={{ marginTop: '-44px', marginBottom: '12px' }}>
                                    {image
                                        ? <img src={image} alt="avatar" className="rounded-circle shadow"
                                            style={{ width: '88px', height: '88px', objectFit: 'cover', border: '4px solid white' }} />
                                        : <div className="d-inline-flex align-items-center justify-content-center rounded-circle shadow fw-bold text-white"
                                            style={{ width: '88px', height: '88px', fontSize: '28px', border: '4px solid white', background: 'linear-gradient(135deg, #0d6efd, #6610f2)' }}>
                                            {initials}
                                          </div>
                                    }
                                    <label htmlFor="avatarInput" title="Change photo"
                                        className="position-absolute bottom-0 end-0 d-flex align-items-center justify-content-center rounded-circle bg-white shadow-sm"
                                        style={{ width: '28px', height: '28px', cursor: 'pointer', border: '2px solid #0d6efd' }}>
                                        <i className="fas fa-camera text-primary" style={{ fontSize: '11px' }}></i>
                                    </label>
                                    <input id="avatarInput" type="file" accept="image/*" className="d-none" onChange={handleImageChange} />
                                </div>

                                <h5 className="fw-bold mb-0 text-dark">{form.name || 'User'}</h5>
                                <p className="text-muted small mb-2" style={{ fontSize: '13px' }}>{form.email}</p>

                                <span className={`badge rounded-pill px-3 py-1 mb-3 ${role === 'admin' ? 'text-danger bg-danger' : 'text-primary bg-primary'}`}
                                    style={{ backgroundColor: role === 'admin' ? 'rgba(220,53,69,.12)' : 'rgba(13,110,253,.12)', fontSize: '12px' }}>
                                    <i className={`fas ${role === 'admin' ? 'fa-shield-alt' : 'fa-user'} me-1`}></i>
                                    {role.charAt(0).toUpperCase() + role.slice(1)}
                                </span>

                                {/* Quick info */}
                                <div className="text-start rounded-3 p-3 mb-3" style={{ background: '#f8f9fa' }}>
                                    {[
                                        { icon: 'fa-phone', val: form.phone },
                                        { icon: 'fa-map-marker-alt', val: form.address },
                                    ].map((item, i) => (
                                        <div key={i} className="d-flex align-items-center gap-2 text-muted small" style={{ marginBottom: i === 0 ? '8px' : 0 }}>
                                            <span className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10"
                                                style={{ width: '26px', height: '26px', flexShrink: 0 }}>
                                                <i className={`fas ${item.icon} text-primary`} style={{ fontSize: '11px' }}></i>
                                            </span>
                                            <span className="text-truncate" style={{ fontSize: '13px' }}>{item.val || 'Not set'}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Nav */}
                                <div className="d-grid gap-2">
                                    {[
                                        { key: 'info',     icon: 'fa-user-edit', label: 'Personal Info' },
                                        { key: 'password', icon: 'fa-lock',      label: 'Change Password' },
                                    ].map(t => (
                                        <button key={t.key} onClick={() => setTab(t.key)}
                                            className={`btn btn-sm text-start rounded-3 fw-semibold ${tab === t.key ? 'btn-primary shadow-sm' : 'btn-light text-muted'}`}
                                            style={{ padding: '10px 14px', fontSize: '13.5px' }}>
                                            <i className={`fas ${t.icon} me-2`}></i>{t.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── Main Panel ── */}
                    <div className="col-lg-9 col-md-8">
                        <div className="card border-0 shadow rounded-4 h-100">

                            {/* Card Header */}
                            <div className="card-header border-0 rounded-top-4 px-4 pt-4 pb-3"
                                style={{ background: 'linear-gradient(135deg, #f8f9ff 0%, #f0f4ff 100%)' }}>
                                <div className="d-flex align-items-center gap-3">
                                    <div className="d-inline-flex align-items-center justify-content-center rounded-3 bg-primary bg-opacity-10"
                                        style={{ width: '52px', height: '52px' }}>
                                        <i className={`fas ${tab === 'info' ? 'fa-user-edit' : 'fa-lock'} text-primary fs-5`}></i>
                                    </div>
                                    <div>
                                        <h5 className="fw-bold mb-0 text-dark">
                                            {tab === 'info' ? 'Personal Information' : 'Change Password'}
                                        </h5>
                                        <small className="text-muted">
                                            {tab === 'info' ? 'Update your name, phone and address' : 'Keep your account secure with a strong password'}
                                        </small>
                                    </div>
                                </div>
                            </div>

                            <div className="card-body p-4 p-lg-5 pt-4">

                                {/* ── Personal Info Form ── */}
                                {tab === 'info' && (
                                    <form onSubmit={handleInfoSubmit}>
                                        <div className="row g-4">

                                            {/* Avatar upload row */}
                                            <div className="col-12">
                                                <div className="d-flex align-items-center gap-4 p-3 rounded-4" style={{ background: '#f8f9fa', border: '1px dashed #dee2e6' }}>
                                                    {image
                                                        ? <img src={image} alt="avatar" className="rounded-circle"
                                                            style={{ width: '64px', height: '64px', objectFit: 'cover', border: '3px solid #0d6efd' }} />
                                                        : <div className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-bold"
                                                            style={{ width: '64px', height: '64px', fontSize: '22px', background: 'linear-gradient(135deg,#0d6efd,#6610f2)', flexShrink: 0 }}>
                                                            {initials}
                                                          </div>
                                                    }
                                                    <div>
                                                        <p className="fw-semibold mb-1 small">Profile Photo</p>
                                                        <p className="text-muted mb-2" style={{ fontSize: '12px' }}>JPG, PNG — max 5MB</p>
                                                        <label htmlFor="avatarInput2" className="btn btn-sm btn-outline-primary rounded-3" style={{ fontSize: '12px' }}>
                                                            <i className="fas fa-upload me-1"></i> Upload Photo
                                                        </label>
                                                        <input id="avatarInput2" type="file" accept="image/*" className="d-none" onChange={handleImageChange} />
                                                    </div>
                                                </div>
                                            </div>

                                            {[
                                                { col: 'col-sm-6', name: 'name',    label: 'Full Name',     icon: 'fa-user',           type: 'text',  placeholder: 'Enter full name',    required: true,  disabled: false },
                                                { col: 'col-sm-6', name: 'email',   label: 'Email Address', icon: 'fa-envelope',       type: 'email', placeholder: '',                   required: false, disabled: true  },
                                                { col: 'col-sm-6', name: 'phone',   label: 'Phone Number',  icon: 'fa-phone',          type: 'tel',   placeholder: 'Enter phone number', required: false, disabled: false },
                                                { col: 'col-sm-6', name: 'address', label: 'Address',       icon: 'fa-map-marker-alt', type: 'text',  placeholder: 'Enter your address', required: false, disabled: false },
                                            ].map(f => (
                                                <div key={f.name} className={f.col}>
                                                    <label className="form-label fw-semibold text-dark" style={{ fontSize: '13.5px' }}>{f.label}</label>
                                                    <div className="input-group">
                                                        <span className="input-group-text" style={{ background: '#f8f9fa', borderRight: 'none' }}>
                                                            <i className={`fas ${f.icon} text-primary`} style={{ fontSize: '13px' }}></i>
                                                        </span>
                                                        <input
                                                            required={f.required}
                                                            type={f.type}
                                                            name={f.name}
                                                            value={form[f.name]}
                                                            onChange={handleChange}
                                                            disabled={f.disabled}
                                                            placeholder={f.placeholder}
                                                            className="form-control"
                                                            style={{ borderLeft: 'none', background: f.disabled ? '#f8f9fa' : 'white', fontSize: '14px' }}
                                                        />
                                                    </div>
                                                </div>
                                            ))}

                                            <div className="col-12 pt-2">
                                                <button type="submit" className="btn btn-primary px-5 py-2 fw-semibold rounded-3 shadow-sm" disabled={saving}>
                                                    {saving
                                                        ? <><span className="spinner-border spinner-border-sm me-2" />Saving...</>
                                                        : <><i className="fas fa-save me-2"></i>Save Changes</>}
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                )}

                                {/* ── Change Password Form ── */}
                                {tab === 'password' && (
                                    <form onSubmit={handlePasswordSubmit}>
                                        <div className="d-flex flex-column gap-4">

                                            {[
                                                { key: 'current', label: 'Current Password',  placeholder: 'Enter current password',  icon: 'fa-lock' },
                                                { key: 'newPass', label: 'New Password',       placeholder: 'Enter new password',       icon: 'fa-key'  },
                                                { key: 'confirm', label: 'Confirm Password',   placeholder: 'Confirm new password',     icon: 'fa-check-circle' },
                                            ].map(field => (
                                                <div key={field.key}>
                                                    <label className="form-label fw-semibold text-dark" style={{ fontSize: '13.5px' }}>{field.label}</label>
                                                    <div className="input-group">
                                                        <span className="input-group-text" style={{ background: '#f8f9fa', borderRight: 'none' }}>
                                                            <i className={`fas ${field.icon} text-primary`} style={{ fontSize: '13px' }}></i>
                                                        </span>
                                                        <input
                                                            required
                                                            type={showPass[field.key] ? 'text' : 'password'}
                                                            value={passwords[field.key]}
                                                            onChange={e => setPasswords({ ...passwords, [field.key]: e.target.value })}
                                                            className="form-control"
                                                            placeholder={field.placeholder}
                                                            style={{ borderLeft: 'none', borderRight: 'none', fontSize: '14px' }}
                                                        />
                                                        <button type="button"
                                                            className="input-group-text"
                                                            style={{ background: '#f8f9fa', borderLeft: 'none', cursor: 'pointer' }}
                                                            onClick={() => setShowPass({ ...showPass, [field.key]: !showPass[field.key] })}>
                                                            <i className={`fas ${showPass[field.key] ? 'fa-eye-slash' : 'fa-eye'} text-muted`} style={{ fontSize: '13px' }}></i>
                                                        </button>
                                                    </div>

                                                    {/* Strength bar under new password */}
                                                    {field.key === 'newPass' && passwords.newPass && (
                                                        <div className="mt-2">
                                                            <div className="d-flex justify-content-between align-items-center mb-1">
                                                                <small className="text-muted">Password strength</small>
                                                                <small className="fw-semibold" style={{ color: strengthInfo[strengthLevel]?.color }}>
                                                                    {strengthInfo[strengthLevel]?.label}
                                                                </small>
                                                            </div>
                                                            <div className="d-flex gap-1">
                                                                {[1, 2, 3].map(lvl => (
                                                                    <div key={lvl} className="rounded-pill flex-fill" style={{
                                                                        height: '5px',
                                                                        background: strengthLevel >= lvl ? strengthInfo[strengthLevel]?.color : '#e9ecef',
                                                                        transition: 'background .3s'
                                                                    }} />
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}

                                            {/* Tips */}
                                            <div className="rounded-4 p-3" style={{ background: '#f0f4ff', border: '1px solid #d0e0ff' }}>
                                                <p className="fw-semibold text-primary mb-2 small"><i className="fas fa-info-circle me-1"></i>Password Tips</p>
                                                {['At least 6 characters long', 'Mix uppercase & lowercase letters', 'Include numbers or symbols'].map((tip, i) => (
                                                    <div key={i} className="d-flex align-items-center gap-2 text-muted small mb-1">
                                                        <i className="fas fa-check text-primary" style={{ fontSize: '11px' }}></i>{tip}
                                                    </div>
                                                ))}
                                            </div>

                                            <div>
                                                <button type="submit" className="btn btn-primary px-5 py-2 fw-semibold rounded-3 shadow-sm" disabled={saving}>
                                                    {saving
                                                        ? <><span className="spinner-border spinner-border-sm me-2" />Updating...</>
                                                        : <><i className="fas fa-key me-2"></i>Update Password</>}
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                )}

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}
