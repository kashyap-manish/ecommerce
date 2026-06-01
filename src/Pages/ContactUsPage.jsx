import React, { useState } from "react";
import HeroSection from "../Component/HeroSection";
import Testimonials from "../Component/Testimonials";
import { useDispatch } from "react-redux";
import { createContactUs } from "../Redux/ActionCreators/ContactUsActionCreators";

const infoCards = [
  {
    icon: "fa-map-marker-alt",
    title: "Our Location",
    lines: ["A-16 GandhiChowk, Chapra", "Bihar, India"],
    color: "#6366f1",
    bg: "#ede9fe",
  },
  {
    icon: "fa-envelope",
    title: "Email Us",
    lines: ["info@trendytraverse.com", "support@trendytraverse.com"],
    href: "mailto:kumarthakurmanish1999@gmail.com",
    color: "#0ea5e9",
    bg: "#e0f2fe",
  },
  {
    icon: "fa-phone-alt",
    title: "Call Us",
    lines: ["+91 1234567890", "Mon – Sat, 9am – 6pm"],
    href: "https://wa.me/+917061974765",
    color: "#10b981",
    bg: "#d1fae5",
  },
];

const socials = [
  { icon: "fa-facebook-f", href: "#", color: "#1877f2" },
  { icon: "fa-instagram",  href: "#", color: "#e1306c" },
  { icon: "fa-twitter",    href: "#", color: "#1da1f2" },
  { icon: "fa-youtube",    href: "#", color: "#ff0000" },
];

export default function ContactUsPage() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    dispatch(createContactUs({ ...form, date: new Date().toISOString() }));
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 5000);
    }, 800);
  }

  return (
    <>
      <HeroSection title="Contact" />

      <div className="container py-5">
        {/* Section Header */}
        <div className="text-center mb-5">
          <span
            className="d-inline-block px-3 py-1 rounded-pill fw-semibold small mb-3"
            style={{ background: "#ede9fe", color: "#6366f1", letterSpacing: "0.05em" }}
          >
            GET IN TOUCH
          </span>
          <h2 className="fw-bold mb-2" style={{ fontSize: "2rem", color: "#1e293b" }}>
            We'd Love to Hear From You
          </h2>
          <p className="text-muted mx-auto" style={{ maxWidth: "480px", lineHeight: 1.7 }}>
            Have a question or feedback? Fill out the form and our team will get back to you within 24 hours.
          </p>
        </div>

        {/* Info Cards */}
        <div className="row g-4 mb-5">
          {infoCards.map((card, i) => (
            <div className="col-md-4" key={i}>
              <a
                href={card.href || undefined}
                target={card.href ? "_blank" : undefined}
                rel="noreferrer"
                className="text-decoration-none"
              >
                <div
                  className="text-center p-4 rounded-4 h-100"
                  style={{
                    border: `1.5px solid ${card.bg}`,
                    background: "#fff",
                    transition: "box-shadow .25s, transform .25s",
                    cursor: card.href ? "pointer" : "default",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = `0 12px 32px ${card.color}22`;
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.borderColor = card.color;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.borderColor = card.bg;
                  }}
                >
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{ width: 64, height: 64, background: card.bg }}
                  >
                    <i className={`fas ${card.icon} fs-5`} style={{ color: card.color }}></i>
                  </div>
                  <h6 className="fw-bold mb-2" style={{ color: "#1e293b" }}>{card.title}</h6>
                  {card.lines.map((line, j) => (
                    <p key={j} className={`mb-0 ${j === 1 ? "text-muted small" : ""}`} style={{ color: j === 0 ? "#334155" : undefined }}>
                      {line}
                    </p>
                  ))}
                </div>
              </a>
            </div>
          ))}
        </div>

        {/* Map + Form Card */}
        <div
          className="row g-0 rounded-4 overflow-hidden"
          style={{ boxShadow: "0 8px 40px rgba(0,0,0,0.10)", border: "1px solid #f1f5f9" }}
        >
          {/* Left Panel */}
          <div
            className="col-lg-5 d-flex flex-column"
            style={{
              background: "linear-gradient(160deg, #6366f1 0%, #4f46e5 60%, #312e81 100%)",
              minHeight: 480,
            }}
          >
            <iframe
              className="w-100"
              style={{ height: 280, border: "none", opacity: 0.85 }}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3566.7!2d84.7333!3d25.7833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3992562c0f0f0f0f%3A0x0!2sGandhi%20Chowk%2C%20Chapra%2C%20Bihar%2C%20India!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="p-4 p-lg-5 flex-grow-1 d-flex flex-column justify-content-between">
              <div>
                <h5 className="fw-bold text-white mb-1">TrendyTraverse</h5>
                <p className="mb-4" style={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>
                  Your trusted fashion destination
                </p>
                <div className="d-flex flex-column gap-3">
                  {infoCards.map((c, i) => (
                    <div key={i} className="d-flex align-items-center gap-3">
                      <div
                        className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                        style={{ width: 36, height: 36, background: "rgba(255,255,255,0.15)" }}
                      >
                        <i className={`fas ${c.icon} small text-white`}></i>
                      </div>
                      <div>
                        <p className="mb-0 small" style={{ color: "rgba(255,255,255,0.6)", fontSize: 11 }}>{c.title}</p>
                        <p className="mb-0 text-white" style={{ fontSize: 13, fontWeight: 500 }}>{c.lines[0]}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <p className="text-white fw-semibold small mb-2">Follow Us</p>
                <div className="d-flex gap-2">
                  {socials.map((s, i) => (
                    <a
                      key={i}
                      href={s.href}
                      className="d-inline-flex align-items-center justify-content-center rounded-circle text-white"
                      style={{
                        width: 38, height: 38,
                        background: "rgba(255,255,255,0.15)",
                        textDecoration: "none",
                        transition: "background .2s, transform .2s",
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = s.color;
                        e.currentTarget.style.transform = "scale(1.1)";
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = "rgba(255,255,255,0.15)";
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                    >
                      <i className={`fab ${s.icon} small`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="col-lg-7 p-4 p-lg-5 bg-white">
            <h4 className="fw-bold mb-1" style={{ color: "#1e293b" }}>Send a Message</h4>
            <p className="text-muted small mb-4">We'll respond within 24 hours.</p>

            {sent && (
              <div
                className="d-flex align-items-center gap-2 rounded-3 p-3 mb-4 small fw-semibold"
                style={{ background: "#d1fae5", color: "#065f46", border: "1px solid #a7f3d0" }}
              >
                <i className="fas fa-check-circle"></i>
                Your message has been sent! We'll be in touch soon.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Full Name *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-white" style={{ borderRight: "none", color: "#94a3b8" }}>
                      <i className="fas fa-user small"></i>
                    </span>
                    <input
                      required type="text" name="name" value={form.name} onChange={handleChange}
                      className="form-control"
                      style={{ borderLeft: "none", paddingLeft: 0 }}
                      placeholder="John Doe"
                    />
                  </div>
                </div>
                <div className="col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Email Address *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-white" style={{ borderRight: "none", color: "#94a3b8" }}>
                      <i className="fas fa-envelope small"></i>
                    </span>
                    <input
                      required type="email" name="email" value={form.email} onChange={handleChange}
                      className="form-control"
                      style={{ borderLeft: "none", paddingLeft: 0 }}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">Subject</label>
                  <div className="input-group">
                    <span className="input-group-text bg-white" style={{ borderRight: "none", color: "#94a3b8" }}>
                      <i className="fas fa-tag small"></i>
                    </span>
                    <input
                      type="text" name="subject" value={form.subject} onChange={handleChange}
                      className="form-control"
                      style={{ borderLeft: "none", paddingLeft: 0 }}
                      placeholder="How can we help?"
                    />
                  </div>
                </div>
                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">Message *</label>
                  <textarea
                    required name="message" value={form.message} onChange={handleChange}
                    className="form-control" rows="5"
                    placeholder="Write your message here..."
                    style={{ resize: "none" }}
                  ></textarea>
                </div>
                <div className="col-12 mt-1">
                  <button
                    type="submit"
                    className="btn w-100 py-3 fw-semibold text-white"
                    disabled={loading}
                    style={{
                      background: loading ? "#a5b4fc" : "linear-gradient(135deg, #6366f1, #4f46e5)",
                      border: "none",
                      borderRadius: 10,
                      fontSize: 15,
                      transition: "opacity .2s",
                    }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Sending...
                      </>
                    ) : (
                      <>Send Message <i className="fas fa-paper-plane ms-2"></i></>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Testimonials />
    </>
  );
}
