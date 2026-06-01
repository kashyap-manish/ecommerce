import React from 'react'

const stats = [
  { icon: 'fa-users',        value: '10K+',  label: 'Happy Customers',    color: '#a78bfa', bg: '#ede9fe' },
  { icon: 'fa-thumbs-up',    value: '99%',   label: 'Quality of Service', color: '#34d399', bg: '#d1fae5' },
  { icon: 'fa-certificate',  value: '33',    label: 'Quality Certificates',color: '#60a5fa', bg: '#dbeafe' },
  { icon: 'fa-box-open',     value: '789+',  label: 'Available Products', color: '#f97316', bg: '#ffedd5' },
]

export default function Facts() {
  return (
    <section className="py-5" style={{ background: 'linear-gradient(135deg,#0f0c29 0%,#302b63 50%,#24243e 100%)' }}>
      <div className="container py-3">
        <div className="text-center mb-5">
          <span className="badge rounded-pill px-3 py-2 mb-3 d-inline-block"
            style={{ background: 'rgba(167,139,250,0.15)', color: '#c4b5fd', border: '1px solid rgba(167,139,250,0.3)', fontSize: '0.78rem', letterSpacing: '1.5px' }}>
            OUR NUMBERS
          </span>
          <h2 className="fw-bold text-white mb-2">Trusted by Thousands</h2>
          <p className="text-white-50" style={{ maxWidth: '420px', margin: '0 auto' }}>
            Numbers that reflect our commitment to quality and customer satisfaction.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {stats.map((s, i) => (
            <div key={i} className="col-6 col-lg-3">
              <div className="text-center rounded-4 p-4 h-100"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(10px)',
                  transition: 'transform .2s, box-shadow .2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 20px 40px rgba(0,0,0,0.3)`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                  style={{ width: 64, height: 64, background: s.bg }}>
                  <i className={`fas ${s.icon} fa-lg`} style={{ color: s.color }}></i>
                </div>
                <h2 className="fw-bold text-white mb-1" style={{ fontSize: 'clamp(1.8rem,4vw,2.4rem)' }}>{s.value}</h2>
                <p className="text-white-50 mb-0 small">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
