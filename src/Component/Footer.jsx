import React, { useState } from "react";
import { Link } from "react-router-dom";

const GOLD = "#e2af18";
const GOLD_DIM = "rgba(226,175,24,0.15)";
const GOLD_BORDER = "rgba(226,175,24,0.25)";

const socialLinks = [
  { icon: "fab fa-twitter", href: "#", label: "Twitter" },
  { icon: "fab fa-facebook-f", href: "#", label: "Facebook" },
  { icon: "fab fa-instagram", href: "#", label: "Instagram" },
  { icon: "fab fa-youtube", href: "#", label: "YouTube" },
  { icon: "fab fa-linkedin-in", href: "#", label: "LinkedIn" },
];

const stats = [
  { icon: "fa fa-users", value: "50K+", label: "Happy Customers" },
  { icon: "fa fa-box-open", value: "10K+", label: "Products" },
  { icon: "fa fa-star", value: "4.9", label: "Avg Rating" },
  { icon: "fa fa-shipping-fast", value: "Free", label: "Delivery" },
];

function FooterLink({ to, children }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={to}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        color: hovered ? GOLD : "rgba(255,255,255,0.55)",
        textDecoration: "none",
        fontSize: "14px",
        padding: "6px 0",
        transition: "color 0.3s",
      }}
    >
      <span style={{ color: GOLD, fontSize: "10px" }}>▶</span>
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
      <div style={{ background: GOLD, padding: "18px 0" }}>
        <div className="container">
          <div className="row g-3 text-center">
            {stats.map(({ icon, value, label }) => (
              <div key={label} className="col-6 col-md-3">
                <div className="d-flex align-items-center justify-content-center gap-2">
                  <i className={icon} style={{ fontSize: "22px", color: "#1a1a1a" }}></i>
                  <div className="text-start">
                    <div style={{ fontWeight: 800, fontSize: "18px", color: "#1a1a1a", lineHeight: 1 }}>{value}</div>
                    <div style={{ fontSize: "12px", color: "#3a3a3a" }}>{label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <footer style={{ background: "#0f0f0f", color: "rgba(255,255,255,0.55)" }}>
        <div className="container py-5">

          {/* Brand + Newsletter Row */}
          <div className="row g-4 align-items-center pb-4 mb-4" style={{ borderBottom: `1px solid ${GOLD_BORDER}` }}>
            <div className="col-lg-5">
              <a href="/" className="text-decoration-none">
                <h2 style={{ color: GOLD, fontWeight: 800, letterSpacing: "1px", marginBottom: "4px" }}>
                  TrendyTraverse
                </h2>
              </a>
              <p style={{ fontSize: "14px", marginBottom: 0 }}>
                Your style, your journey — discover the latest trends delivered to your door.
              </p>
            </div>
            <div className="col-lg-4">
              <p style={{ color: "rgba(255,255,255,0.7)", fontWeight: 600, marginBottom: "10px", fontSize: "14px" }}>
                <i className="fa fa-envelope me-2" style={{ color: GOLD }}></i>
                Subscribe for exclusive deals
              </p>
              <form onSubmit={handleSubscribe}>
                <div style={{ display: "flex", background: "#1e1e1e", borderRadius: "50px", border: `1px solid ${GOLD_BORDER}`, overflow: "hidden" }}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    style={{
                      flex: 1, background: "transparent", border: "none", outline: "none",
                      padding: "10px 18px", color: "white", fontSize: "14px",
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      background: GOLD, border: "none", borderRadius: "50px",
                      padding: "10px 20px", fontWeight: 700, color: "#1a1a1a",
                      fontSize: "13px", cursor: "pointer", margin: "3px",
                    }}
                  >
                    {subscribed ? "✓ Done!" : "Subscribe"}
                  </button>
                </div>
              </form>
            </div>
            <div className="col-lg-3">
              <div className="d-flex justify-content-lg-end gap-2 flex-wrap">
                {socialLinks.map(({ icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    title={label}
                    style={{
                      width: "40px", height: "40px", borderRadius: "50%",
                      border: `1px solid ${GOLD_BORDER}`, display: "flex",
                      alignItems: "center", justifyContent: "center",
                      color: "rgba(255,255,255,0.6)", textDecoration: "none",
                      transition: "all 0.3s", fontSize: "14px",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = GOLD;
                      e.currentTarget.style.color = "#1a1a1a";
                      e.currentTarget.style.borderColor = GOLD;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "rgba(255,255,255,0.6)";
                      e.currentTarget.style.borderColor = GOLD_BORDER;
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
              <h6 style={{ color: GOLD, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", marginBottom: "16px" }}>
                About Us
              </h6>
              <p style={{ fontSize: "14px", lineHeight: "1.8" }}>
                TrendyTraverse brings you the latest fashion trends with quality products and a seamless shopping experience — from discovery to delivery.
              </p>
              <div className="d-flex gap-3 mt-3">
                {[
                  { icon: "fa fa-shield-alt", text: "Secure Payments" },
                  { icon: "fa fa-undo", text: "Easy Returns" },
                ].map(({ icon, text }) => (
                  <div key={text} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", background: GOLD_DIM, padding: "6px 12px", borderRadius: "20px", border: `1px solid ${GOLD_BORDER}` }}>
                    <i className={icon} style={{ color: GOLD }}></i>
                    <span style={{ color: "rgba(255,255,255,0.7)" }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6">
              <h6 style={{ color: GOLD, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", marginBottom: "16px" }}>
                Quick Links
              </h6>
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/about">About Us</FooterLink>
              <FooterLink to="/shop">Shop</FooterLink>
              <FooterLink to="/features">Features</FooterLink>
            </div>

            {/* Support */}
            <div className="col-lg-2 col-md-6">
              <h6 style={{ color: GOLD, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", marginBottom: "16px" }}>
                Support
              </h6>
              <FooterLink to="/testimonials">Testimonials</FooterLink>
              <FooterLink to="/contactus">Contact Us</FooterLink>
              <FooterLink to="#">Terms & Conditions</FooterLink>
              <FooterLink to="#">Refund Policy</FooterLink>
            </div>

            {/* Contact */}
            <div className="col-lg-4 col-md-6">
              <h6 style={{ color: GOLD, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", marginBottom: "16px" }}>
                Contact Us
              </h6>
              {[
                { icon: "fa fa-map-marker-alt", content: "A-16 GandhiChowk, Chapra, Bihar", href: null },
                { icon: "fa fa-phone", content: "+91 7061974765", href: "tel:+917061974765" },
                { icon: "fa fa-envelope", content: "kumarthakurmanish1999@gmail.com", href: "mailto:kumarthakurmanish1999@gmail.com" },
                { icon: "fab fa-whatsapp", content: "WhatsApp: +91 7061974765", href: "https://wa.me/+917061974765" },
              ].map(({ icon, content, href }) => (
                <div key={content} style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "12px" }}>
                  <i className={icon} style={{ color: GOLD, marginTop: "3px", minWidth: "16px" }}></i>
                  {href ? (
                    <a href={href} style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none", fontSize: "14px", wordBreak: "break-all" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = GOLD)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
                    >{content}</a>
                  ) : (
                    <span style={{ fontSize: "14px" }}>{content}</span>
                  )}
                </div>
              ))}
              <img src="img/payment.png" className="img-fluid mt-2" alt="Payment methods" style={{ opacity: 0.75, maxWidth: "180px" }} />
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div style={{ borderTop: `1px solid ${GOLD_BORDER}`, background: "#080808" }}>
          <div className="container py-3">
            <div className="row align-items-center">
              <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
                <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>
                  © {new Date().getFullYear()}{" "}
                  <a href="/" style={{ color: GOLD, textDecoration: "none", fontWeight: 600 }}>TrendyTraverse</a>
                  . All rights reserved.
                </span>
              </div>
              <div className="col-md-6 text-center text-md-end" style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>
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
          position: "fixed", right: "30px", bottom: "30px",
          width: "45px", height: "45px", borderRadius: "50%",
          background: GOLD, border: "none", color: "#1a1a1a",
          fontSize: "16px", cursor: "pointer", zIndex: 99,
          boxShadow: `0 4px 20px rgba(226,175,24,0.4)`,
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
