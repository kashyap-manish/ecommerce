import React, { useState, useEffect } from 'react'

export default function EnquiryPopup() {
  const [show, setShow] = useState(() => !sessionStorage.getItem('enquiryShown'))
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  useEffect(() => {
    sessionStorage.setItem('enquiryShown', 'true')
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Enquiry submitted successfully!')
    setShow(false)
  }

  if (!show) return null

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      background: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex',
      alignItems: 'center', justifyContent: 'center'
    }}>
      <div className="bg-white rounded p-4" style={{ width: '100%', maxWidth: '450px', position: 'relative' }}>
        <button onClick={() => setShow(false)} className="btn-close position-absolute" style={{ top: '12px', right: '12px' }}></button>
        <h4 className="text-primary mb-3">Send Enquiry</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input type="text" name="name" className="form-control" placeholder="Your Name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <input type="email" name="email" className="form-control" placeholder="Your Email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <input type="tel" name="phone" className="form-control" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <textarea name="message" className="form-control" placeholder="Your Message" rows="3" value={form.message} onChange={handleChange} required></textarea>
          </div>
          <button type="submit" className="btn btn-primary w-100">Submit Enquiry</button>
        </form>
      </div>
    </div>
  )
}
