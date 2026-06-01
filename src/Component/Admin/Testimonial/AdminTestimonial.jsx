import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../../Sidebar";
import { deleteTestimonial, getTestimonial } from "../../../Redux/ActionCreators/TestimonialActionCreators";

export default function AdminTestimonial() {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();
  const TestimonialStateData = useSelector((state) => state.TestimonialStateData);

  useEffect(() => {
    dispatch(getTestimonial());
  }, [TestimonialStateData.length]);

  const filtered = Array.isArray(TestimonialStateData)
    ? TestimonialStateData.filter((t) =>
        t.name?.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this testimonial?")) {
      dispatch(deleteTestimonial({ id }));
    }
  };

  const stars = [1, 2, 3, 4, 5];

  return (
    <div style={s.page}>
      <div style={s.sidebar}><Sidebar /></div>
      <div style={s.main}>

        {/* Header */}
        <div style={s.header}>
          <div>
            <h4 style={s.title}>Testimonials</h4>
            <p style={s.subtitle}>{filtered.length} total testimonials</p>
          </div>
          <Link to="/admin/testimonials/create" style={s.addBtn}>
            <i className="fa fa-plus" style={{ marginRight: 8 }} />
            Add Testimonial
          </Link>
        </div>

        {/* Search */}
        <div style={s.searchWrap}>
          <i className="fa fa-search" style={s.searchIcon} />
          <input
            style={s.searchInput}
            placeholder="Search testimonials..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={s.empty}>
            <i className="fa fa-star" style={{ fontSize: 48, color: "#cbd5e1", marginBottom: 12 }} />
            <p style={{ color: "#94a3b8" }}>No testimonials found</p>
          </div>
        ) : (
          <div style={s.grid}>
            {filtered.map((item) => (
              <div key={item.id} style={s.card}>
                {/* Quote icon */}
                <div style={s.quoteIcon}>"</div>

                {/* Message */}
                <p style={s.message}>
                  {item.message?.length > 120 ? item.message.slice(0, 120) + "…" : item.message}
                </p>

                {/* Stars */}
                <div style={s.stars}>
                  {stars.map((i) => (
                    <i key={i} className="fa fa-star" style={{ color: "#f59e0b", fontSize: 13 }} />
                  ))}
                </div>

                {/* Author */}
                <div style={s.author}>
                  <div style={s.avatarWrap}>
                    {item.pic ? (
                      <img
                        src={`${process.env.REACT_APP_SERVER}${item.pic}`}
                        alt={item.name}
                        style={s.avatar}
                      />
                    ) : (
                      <div style={s.avatarFallback}>
                        {item.name?.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div>
                    <p style={s.authorName}>{item.name}</p>
                    <span style={{ ...s.badge, ...(item.active ? s.badgeGreen : s.badgeRed) }}>
                      {item.active ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div style={s.cardFooter}>
                  <Link to={`/admin/testimonials/update/${item.id}`} style={s.editBtn}>
                    <i className="fa fa-edit" style={{ marginRight: 6 }} />Edit
                  </Link>
                  <button style={s.deleteBtn} onClick={() => handleDelete(item.id)}>
                    <i className="fa fa-trash" style={{ marginRight: 6 }} />Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  page: { display: "flex", minHeight: "100vh", background: "#f1f5f9" },
  sidebar: { flexShrink: 0 },
  main: { flex: 1, padding: "32px 28px", overflowY: "auto" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 },
  title: { margin: 0, fontWeight: 700, fontSize: 24, color: "#1e293b" },
  subtitle: { margin: "4px 0 0", color: "#64748b", fontSize: 14 },
  addBtn: {
    display: "inline-flex", alignItems: "center", background: "#6366f1",
    color: "#fff", padding: "10px 20px", borderRadius: 10, textDecoration: "none",
    fontWeight: 600, fontSize: 14, boxShadow: "0 2px 8px rgba(99,102,241,0.35)",
  },
  searchWrap: { position: "relative", marginBottom: 24, maxWidth: 360 },
  searchIcon: { position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#94a3b8" },
  searchInput: {
    width: "100%", padding: "10px 14px 10px 40px", borderRadius: 10,
    border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none",
    background: "#fff", boxSizing: "border-box",
  },
  empty: { textAlign: "center", padding: "80px 0", display: "flex", flexDirection: "column", alignItems: "center" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 },
  card: {
    background: "#fff", borderRadius: 14, padding: "24px",
    boxShadow: "0 1px 6px rgba(0,0,0,0.07)", display: "flex",
    flexDirection: "column", position: "relative", overflow: "hidden",
  },
  quoteIcon: {
    position: "absolute", top: 12, right: 20, fontSize: 72,
    color: "#e0e7ff", fontFamily: "Georgia, serif", lineHeight: 1, userSelect: "none",
  },
  message: { fontSize: 14, color: "#475569", lineHeight: 1.7, flex: 1, margin: "0 0 14px", position: "relative" },
  stars: { display: "flex", gap: 3, marginBottom: 16 },
  author: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16 },
  avatarWrap: { flexShrink: 0 },
  avatar: { width: 48, height: 48, borderRadius: "50%", objectFit: "cover", border: "2px solid #e0e7ff" },
  avatarFallback: {
    width: 48, height: 48, borderRadius: "50%", background: "#6366f1",
    color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: 700, fontSize: 18,
  },
  authorName: { margin: "0 0 4px", fontWeight: 700, fontSize: 14, color: "#1e293b" },
  badge: { padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 },
  badgeGreen: { background: "#dcfce7", color: "#16a34a" },
  badgeRed: { background: "#fee2e2", color: "#dc2626" },
  cardFooter: { display: "flex", gap: 8, borderTop: "1px solid #f1f5f9", paddingTop: 14, marginTop: "auto" },
  editBtn: {
    flex: 1, padding: "9px 0", textAlign: "center", background: "#eff6ff",
    color: "#3b82f6", fontWeight: 600, fontSize: 13, textDecoration: "none",
    borderRadius: 8,
  },
  deleteBtn: {
    flex: 1, padding: "9px 0", textAlign: "center", background: "#fff5f5",
    color: "#ef4444", fontWeight: 600, fontSize: 13, border: "none",
    cursor: "pointer", borderRadius: 8,
  },
};
