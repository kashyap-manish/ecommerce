import React, { useState } from "react";
import { Link } from "react-router-dom";

const PRIMARY = "#e94560";
const BLUE = "#0d6efd";

const socialLinks = [
  { icon: "fab fa-twitter",    href: "#", label: "Twitter",   color: "#1da1f2" },
  { icon: "fab fa-facebook-f", href: "#", label: "Facebook",  color: "#1877f2" },
  { icon: "fab fa-instagram",  href: "#", label: "Instagram", color: "#e1306c" },
  { icon: "fab fa-youtube",    href: "#", label: "YouTube",   color: "#ff0000" },
  { icon: "fab fa-linkedin-in",href: "#", label: "LinkedIn",  color: "#0077b5" },
];

const stats = [
  { icon: "fa fa-users",        value: "50K+", label: "Happy Customers" },
  { icon: "fa fa-box-open",     value: "10K+", label: "Products" },
  { icon: "fa fa-star",         value: "4.9",  label: "Avg Rating" },
  { icon: "fa fa-shipping-fast",value: "Free", label: "Delivery" },
];

function FooterLink({ to, children }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={to}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", alignItems: "center", gap: 8,
        color: hovered ? PRIMARY : "#64748b",
        textDecoration: "none", fontSize: 14,
        padding: "5px 0", transition: "color 0.2s",
      }}
    >
      <span style={{ color: PRIMARY, fontSize: 10 }}>▶</span>
      {children}
    </Link>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <>
      {/* Stats Bar */}
      <div style={{ background: "linear-gradient(135deg, #e94560, #c0392b)", padding: "18px 0" }}>
        <div className="container">
          <div className="row g-3 text-center">
            {stats.map(({ icon, value, label }) => (
              <div key={label} className="col-6 col-md-3">
                <div className="d-flex align-items-center justify-content-center gap-2">
                  <i className={icon} style={{ fontSize: 22, color: "#fff" }}></i>
                  <div className="text-start">
                    <div style={{ fontWeight: 800, fontSize: 18, color: "#fff", lineHeight: 1 }}>{value}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)" }}>{label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <footer style={{ background: "#f8fafc", borderTop: "1px solid #f1f5f9", color: "#64748b" }}>
        <div className="container py-5">

          {/* Brand + Newsletter Row */}
          <div
            className="row g-4 align-items-center pb-4 mb-4"
            style={{ borderBottom: "1px solid #e2e8f0" }}
          >
            <div className="col-lg-5">
              <Link to="/" className="text-decoration-none d-flex align-items-center gap-2 mb-2">
                <div style={{
                  width: 38, height: 38, borderRadius: 10,
                  background: "linear-gradient(135deg,#e94560,#0d6efd)",
                  color: "#fff", display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 16,
                }}>
                  <i className="fa fa-store" />
                </div>
                <span>
                  <span style={{ fontSize: 20, fontWeight: 800, color: "#1e293b", letterSpacing: "-0.5px" }}>Trendy</span>
                  <span style={{ fontSize: 20, fontWeight: 800, color: PRIMARY, letterSpacing: "-0.5px" }}>Traverse</span>
                </span>
              </Link>
              <p style={{ fontSize: 14, color: "#64748b", marginBottom: 0, lineHeight: 1.7 }}>
                Your style, your journey — discover the latest trends delivered to your door.
              </p>
            </div>

            <div className="col-lg-4">
              <p style={{ color: "#1e293b", fontWeight: 600, marginBottom: 10, fontSize: 14 }}>
                <i className="fa fa-envelope me-2" style={{ color: PRIMARY }}></i>
                Subscribe for exclusive deals
              </p>
              <form onSubmit={handleSubscribe}>
                <div style={{
                  display: "flex", background: "#fff", borderRadius: 50,
                  border: "1.5px solid #e2e8f0", overflow: "hidden",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                }}>
                  <input
                    type="email" value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email" required
                    style={{
                      flex: 1, background: "transparent", border: "none",
                      outline: "none", padding: "10px 18px",
                      color: "#1e293b", fontSize: 14,
                    }}
                  />
                  <button type="submit" style={{
                    background: "linear-gradient(135deg,#e94560,#c0392b)",
                    border: "none", borderRadius: 50,
                    padding: "10px 20px", fontWeight: 700,
                    color: "#fff", fontSize: 13, cursor: "pointer", margin: 3,
                  }}>
                    {subscribed ? "✓ Done!" : "Subscribe"}
                  </button>
                </div>
              </form>
            </div>

            <div className="col-lg-3">
              <div className="d-flex justify-content-lg-end gap-2 flex-wrap">
                {socialLinks.map(({ icon, href, label, color }) => (
                  <a
                    key={label} href={href} title={label}
                    style={{
                      width: 40, height: 40, borderRadius: "50%",
                      border: "1.5px solid #e2e8f0", display: "flex",
                      alignItems: "center", justifyContent: "center",
                      color: "#64748b", textDecoration: "none",
                      background: "#fff", transition: "all 0.25s", fontSize: 14,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = color;
                      e.currentTarget.style.color = "#fff";
                      e.currentTarget.style.borderColor = color;
                      e.currentTarget.style.transform = "translateY(-3px)";
                      e.currentTarget.style.boxShadow = `0 6px 16px ${color}44`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "#fff";
                      e.currentTarget.style.color = "#64748b";
                      e.currentTarget.style.borderColor = "#e2e8f0";
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <i className={icon}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Links Row */}
          <div className="row g-4">
            {/* About */}
            <div className="col-lg-4 col-md-6">
              <h6 style={{ color: "#1e293b", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", fontSize: 12, marginBottom: 16 }}>
                About Us
              </h6>
              <p style={{ fontSize: 14, lineHeight: 1.8, color: "#64748b" }}>
                TrendyTraverse brings you the latest fashion trends with quality products and a seamless shopping experience — from discovery to delivery.
              </p>
              <div className="d-flex gap-2 mt-3 flex-wrap">
                {[
                  { icon: "fa fa-shield-alt", text: "Secure Payments", color: "#d1fae5", iconColor: "#059669" },
                  { icon: "fa fa-undo",        text: "Easy Returns",    color: "#dbeafe", iconColor: BLUE },
                ].map(({ icon, text, color, iconColor }) => (
                  <div key={text} style={{
                    display: "flex", alignItems: "center", gap: 6,
                    fontSize: 12, background: color,
                    padding: "6px 12px", borderRadius: 20,
                  }}>
                    <i className={icon} style={{ color: iconColor }}></i>
                    <span style={{ color: "#334155", fontWeight: 500 }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6">
              <h6 style={{ color: "#1e293b", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", fontSize: 12, marginBottom: 16 }}>
                Quick Links
              </h6>
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/about">About Us</FooterLink>
              <FooterLink to="/shop">Shop</FooterLink>
              <FooterLink to="/features">Features</FooterLink>
            </div>

            {/* Support */}
            <div className="col-lg-2 col-md-6">
              <h6 style={{ color: "#1e293b", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", fontSize: 12, marginBottom: 16 }}>
                Support
              </h6>
              <FooterLink to="/testimonials">Testimonials</FooterLink>
              <FooterLink to="/contactus">Contact Us</FooterLink>
              <FooterLink to="/terms">Terms & Conditions</FooterLink>
              <FooterLink to="/policy">Refund Policy</FooterLink>
            </div>

            {/* Contact */}
            <div className="col-lg-4 col-md-6">
              <h6 style={{ color: "#1e293b", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", fontSize: 12, marginBottom: 16 }}>
                Contact Us
              </h6>
              {[
                { icon: "fa fa-map-marker-alt", content: "A-16 GandhiChowk, Chapra, Bihar", href: null },
                { icon: "fa fa-phone",          content: "+91 7061974765",                   href: "tel:+917061974765" },
                { icon: "fa fa-envelope",       content: "kumarthakurmanish1999@gmail.com",  href: "mailto:kumarthakurmanish1999@gmail.com" },
                { icon: "fab fa-whatsapp",      content: "WhatsApp: +91 7061974765",         href: "https://wa.me/+917061974765" },
              ].map(({ icon, content, href }) => (
                <div key={content} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                    background: "rgba(233,69,96,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <i className={icon} style={{ color: PRIMARY, fontSize: 13 }}></i>
                  </div>
                  {href ? (
                    <a href={href} style={{ color: "#64748b", textDecoration: "none", fontSize: 13, wordBreak: "break-all", paddingTop: 6, transition: "color 0.2s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = PRIMARY)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
                    >{content}</a>
                  ) : (
                    <span style={{ fontSize: 13, paddingTop: 6 }}>{content}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div style={{ borderTop: "1px solid #e2e8f0", background: "#fff" }}>
          <div className="container py-3">
            <div className="row align-items-center">
              <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
                <span style={{ fontSize: 13, color: "#94a3b8" }}>
                  © {new Date().getFullYear()}{" "}
                  <Link to="/" style={{ color: PRIMARY, textDecoration: "none", fontWeight: 600 }}>TrendyTraverse</Link>
                  . All rights reserved.
                </span>
              </div>
              <div className="col-md-6 text-center text-md-end" style={{ fontSize: 13, color: "#94a3b8" }}>
                Crafted with <span style={{ color: "#e74c3c" }}>♥</span> for a better shopping experience.
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <button
        onClick={scrollToTop}
        title="Back to top"
        style={{
          position: "fixed", right: 30, bottom: 30,
          width: 45, height: 45, borderRadius: "50%",
          background: "linear-gradient(135deg,#e94560,#c0392b)",
          border: "none", color: "#fff", fontSize: 16,
          cursor: "pointer", zIndex: 99,
          boxShadow: "0 4px 20px rgba(233,69,96,0.4)",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "transform 0.3s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <i className="fa fa-arrow-up"></i>
      </button>
    </>
  );
}
