import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const NAV_LINKS = [
  { to: "/",            label: "Home" },
  { to: "/about",       label: "About" },
  { to: "/features",    label: "Features" },
  { to: "/shop",        label: "Shop" },
  { to: "/testimonials",label: "Testimonials" },
  { to: "/contactus",   label: "Contact" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const CartStateData     = useSelector((s) => s.CartStateData);
  const WishlistStateData = useSelector((s) => s.WishlistStateData);

  const userId   = localStorage.getItem("userid");
  const username = localStorage.getItem("username");
  const userRole = localStorage.getItem("userrole");

  const cartCount     = CartStateData.filter((x) => x.user === userId).length;
  const wishlistCount = WishlistStateData.filter((x) => x.user === userId).length;

  const [scrolled,     setScrolled]     = useState(false);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function handleLogout() {
    localStorage.clear();
    navigate("/login");
    window.location.reload();
  }

  function getInitials(name) {
    if (!name) return "U";
    return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
  }

  return (
    <>
      {/* ── Main Navbar ── */}
      <nav style={{ ...s.nav, ...(scrolled ? s.navScrolled : {}) }}>
        <div style={s.navInner}>

          {/* Brand */}
          <Link to="/" style={s.brand} onClick={() => setMobileOpen(false)}>
            <span style={s.brandIcon}><i className="fa fa-store" /></span>
            <span>
              <span style={s.brandMain}>Trendy</span>
              <span style={s.brandAccent}>Traverse</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="navbar-desktop-links" style={s.desktopLinks}>
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                style={({ isActive }) => ({ ...s.navLink, ...(isActive ? s.navLinkActive : {}) })}
              >
                {label}
                <span style={s.linkUnderline} />
              </NavLink>
            ))}
          </div>

          {/* Right actions */}
          <div style={s.actions}>

            {/* Wishlist */}
            <NavLink to="/wishlist" style={s.iconBtn} title="Wishlist">
              <i className="fa fa-heart" style={{ color: "#e94560" }} />
              {wishlistCount > 0 && <span style={{ ...s.badge, background: "#e94560" }}>{wishlistCount}</span>}
            </NavLink>

            {/* Cart */}
            <NavLink to="/cart" style={s.iconBtn} title="Cart">
              <i className="fa fa-shopping-cart" style={{ color: "#0d6efd" }} />
              {cartCount > 0 && <span style={{ ...s.badge, background: "#0d6efd" }}>{cartCount}</span>}
            </NavLink>

            {/* User */}
            {userId ? (
              <div style={s.dropdownWrap} ref={dropdownRef}>
                <button style={s.avatarBtn} onClick={() => setDropdownOpen((p) => !p)}>
                  <div style={s.avatar}>{getInitials(username)}</div>
                  <span className="navbar-avatar-name" style={s.avatarName}>{username?.split(" ")[0]}</span>
                  <i className={`fa fa-chevron-${dropdownOpen ? "up" : "down"}`} style={s.chevron} />
                </button>
                {dropdownOpen && (
                  <div style={s.dropdown}>
                    <div style={s.dropdownHeader}>
                      <div style={{ ...s.avatar, ...s.dropdownAvatar }}>{getInitials(username)}</div>
                      <div>
                        <p style={s.dropdownName}>{username}</p>
                        <p style={s.dropdownRole}>Customer</p>
                      </div>
                    </div>
                    <div style={s.dropdownDivider} />
                    {[
                      { to: "/orders",  icon: "fa-box",        label: "My Orders" },
                      { to: "/wishlist",icon: "fa-heart",       label: "Wishlist" },
                      { to: "/update-profile", icon: "fa-user-edit", label: "Profile" },
                      ...(userRole === "admin" ? [{ to: "/admin", icon: "fa-cog", label: "Admin Panel" }] : []),
                    ].map(({ to, icon, label }) => (
                      <Link
                        key={to}
                        to={to}
                        style={s.dropdownItem}
                        onClick={() => setDropdownOpen(false)}
                        onMouseEnter={(e) => e.currentTarget.style.background = "#f8fafc"}
                        onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                      >
                        <i className={`fa ${icon}`} style={s.dropdownIcon} />
                        {label}
                      </Link>
                    ))}
                    <div style={s.dropdownDivider} />
                    <button
                      style={s.logoutBtn}
                      onClick={handleLogout}
                      onMouseEnter={(e) => e.currentTarget.style.background = "#fff5f5"}
                      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                    >
                      <i className="fa fa-sign-out-alt" style={{ ...s.dropdownIcon, color: "#ef4444" }} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" style={s.loginBtn}>
                <i className="fa fa-user" style={{ marginRight: 7 }} /><span className="navbar-login-text">Login</span>
              </Link>
            )}

            {/* Mobile hamburger */}
            <button className="navbar-hamburger" style={s.hamburger} onClick={() => setMobileOpen((p) => !p)}>
              <i className={`fa ${mobileOpen ? "fa-times" : "fa-bars"}`} />
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        {mobileOpen && (
          <div style={s.mobileMenu}>
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                style={({ isActive }) => ({ ...s.mobileLink, ...(isActive ? s.mobileLinkActive : {}) })}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </NavLink>
            ))}
            <div style={s.mobileDivider} />
            <div style={s.mobileActions}>
              <NavLink to="/wishlist" style={s.mobileIconBtn} onClick={() => setMobileOpen(false)}>
                <i className="fa fa-heart" style={{ color: "#e94560", marginRight: 8 }} />
                Wishlist {wishlistCount > 0 && <span style={{ ...s.badge, background: "#e94560", position: "static", marginLeft: 6 }}>{wishlistCount}</span>}
              </NavLink>
              <NavLink to="/cart" style={s.mobileIconBtn} onClick={() => setMobileOpen(false)}>
                <i className="fa fa-shopping-cart" style={{ color: "#0d6efd", marginRight: 8 }} />
                Cart {cartCount > 0 && <span style={{ ...s.badge, background: "#0d6efd", position: "static", marginLeft: 6 }}>{cartCount}</span>}
              </NavLink>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer so content doesn't hide under fixed navbar */}
      <div style={s.spacer} />
    </>
  );
}

const s = {
  /* Navbar */
  nav:         { position: "fixed", top: 0, left: 0, right: 0, zIndex: 999, background: "#fff", borderBottom: "1px solid #f1f5f9", transition: "box-shadow 0.3s" },
  navScrolled: { boxShadow: "0 4px 24px rgba(0,0,0,0.10)" },
  navInner:    { maxWidth: 1280, margin: "0 auto", padding: "0 24px", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 },

  /* Brand */
  brand:       { display: "flex", alignItems: "center", gap: 10, textDecoration: "none" },
  brandIcon:   { width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg,#e94560,#0d6efd)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 },
  brandMain:   { fontSize: 20, fontWeight: 800, color: "#1e293b", letterSpacing: "-0.5px" },
  brandAccent: { fontSize: 20, fontWeight: 800, color: "#e94560", letterSpacing: "-0.5px" },

  /* Desktop links */
  desktopLinks: { display: "flex", alignItems: "center", gap: 4 },
  navLink:      { position: "relative", padding: "8px 14px", fontSize: 14, fontWeight: 600, color: "#475569", textDecoration: "none", borderRadius: 8, transition: "color 0.2s" },
  navLinkActive: { color: "#e94560" },
  linkUnderline: { display: "none" },

  /* Actions */
  actions:  { display: "flex", alignItems: "center", gap: 6 },
  iconBtn:  { position: "relative", width: 40, height: 40, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, textDecoration: "none", background: "#f8fafc", border: "1.5px solid #f1f5f9", transition: "background 0.2s" },
  badge:    { position: "absolute", top: -6, right: -6, minWidth: 18, height: 18, borderRadius: 9, color: "#fff", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 4px" },

  /* Login btn */
  loginBtn: { display: "inline-flex", alignItems: "center", padding: "9px 20px", borderRadius: 10, background: "linear-gradient(135deg,#e94560,#c0392b)", color: "#fff", fontWeight: 700, fontSize: 13, textDecoration: "none", boxShadow: "0 4px 12px rgba(233,69,96,0.3)" },

  /* User dropdown */
  dropdownWrap:   { position: "relative" },
  avatarBtn:      { display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 10, border: "1.5px solid #f1f5f9", background: "#f8fafc", cursor: "pointer" },
  avatar:         { width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#e94560,#0d6efd)", color: "#fff", fontWeight: 700, fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  avatarName:     { fontSize: 13, fontWeight: 600, color: "#1e293b", maxWidth: 80, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  chevron:        { fontSize: 10, color: "#94a3b8" },
  dropdown:       { position: "absolute", top: "calc(100% + 10px)", right: 0, width: 230, background: "#fff", borderRadius: 14, boxShadow: "0 12px 40px rgba(0,0,0,0.14)", border: "1px solid #f1f5f9", overflow: "hidden", zIndex: 100 },
  dropdownHeader: { display: "flex", alignItems: "center", gap: 12, padding: "16px 16px 12px" },
  dropdownAvatar: { width: 42, height: 42, fontSize: 15 },
  dropdownName:   { margin: 0, fontWeight: 700, fontSize: 14, color: "#1e293b" },
  dropdownRole:   { margin: "2px 0 0", fontSize: 11, color: "#94a3b8" },
  dropdownDivider:{ height: 1, background: "#f1f5f9", margin: "4px 0" },
  dropdownItem:   { display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", fontSize: 13, fontWeight: 500, color: "#334155", textDecoration: "none", transition: "background 0.15s" },
  dropdownIcon:   { width: 16, color: "#6366f1", fontSize: 13 },
  logoutBtn:      { width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", fontSize: 13, fontWeight: 500, color: "#ef4444", background: "transparent", border: "none", cursor: "pointer", transition: "background 0.15s" },

  /* Hamburger */
  hamburger: { display: "none", width: 40, height: 40, borderRadius: 10, border: "1.5px solid #f1f5f9", background: "#f8fafc", alignItems: "center", justifyContent: "center", fontSize: 16, color: "#475569", cursor: "pointer" },

  /* Mobile menu */
  mobileMenu:     { borderTop: "1px solid #f1f5f9", background: "#fff", padding: "12px 24px 20px" },
  mobileLink:     { display: "block", padding: "11px 14px", fontSize: 15, fontWeight: 600, color: "#475569", textDecoration: "none", borderRadius: 10, transition: "background 0.15s" },
  mobileLinkActive:{ color: "#e94560", background: "#fff5f7" },
  mobileDivider:  { height: 1, background: "#f1f5f9", margin: "10px 0" },
  mobileActions:  { display: "flex", gap: 10 },
  mobileIconBtn:  { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "10px", borderRadius: 10, background: "#f8fafc", border: "1.5px solid #f1f5f9", fontSize: 13, fontWeight: 600, color: "#475569", textDecoration: "none" },

  /* Spacer */
  spacer: { height: 68 },
};
