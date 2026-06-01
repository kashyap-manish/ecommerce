import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Sidebar from "../../Sidebar";
import { deleteProduct, getProduct } from "../../../Redux/ActionCreators/ProductActionCreators";

export default function AdminProduct() {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();
  const ProductStateData = useSelector((state) => state.ProductStateData);

  useEffect(() => {
    dispatch(getProduct());
  }, []);

  const filtered = Array.isArray(ProductStateData)
    ? ProductStateData.filter(Boolean).filter((p) =>
        p.name?.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      dispatch(deleteProduct({ id }));
    }
  };

  return (
    <div style={s.page}>
      <div style={s.sidebar}><Sidebar /></div>
      <div style={s.main}>
        {/* Header */}
        <div style={s.header}>
          <div>
            <h4 style={s.title}>Products</h4>
            <p style={s.subtitle}>{filtered.length} total products</p>
          </div>
          <Link to="/admin/product/create" style={s.addBtn}>
            <i className="fa fa-plus" style={{ marginRight: 8 }} />
            Add Product
          </Link>
        </div>

        {/* Search */}
        <div style={s.searchWrap}>
          <i className="fa fa-search" style={s.searchIcon} />
          <input
            style={s.searchInput}
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={s.empty}>
            <i className="fa fa-box-open" style={{ fontSize: 48, color: "#cbd5e1", marginBottom: 12 }} />
            <p style={{ color: "#94a3b8" }}>No products found</p>
          </div>
        ) : (
          <div style={s.grid}>
            {filtered.map((item) => (
              <div key={item.id} style={s.card}>
                {/* Image */}
                <div style={s.imgWrap}>
                  {Array.isArray(item.pic) && item.pic[0] ? (
                    <img
                      src={`${process.env.REACT_APP_SERVER}${item.pic[0]}`}
                      alt={item.name}
                      style={s.img}
                    />
                  ) : (
                    <div style={s.noImg}><i className="fa fa-image" style={{ fontSize: 32, color: "#cbd5e1" }} /></div>
                  )}
                  <span style={{ ...s.badge, ...(item.active ? s.badgeGreen : s.badgeRed) }}>
                    {item.active ? "Active" : "Inactive"}
                  </span>
                </div>

                {/* Info */}
                <div style={s.cardBody}>
                  <p style={s.productName}>{item.name}</p>
                  <p style={s.meta}>{item.brand} · {item.maincategory}</p>

                  <div style={s.priceRow}>
                    <span style={s.finalPrice}>₹{item.finalPrice}</span>
                    <span style={s.basePrice}>₹{item.basePrice}</span>
                    <span style={s.discount}>{item.discount}% off</span>
                  </div>

                  <div style={s.tagRow}>
                    <span style={{ ...s.tag, ...(item.stock ? s.tagGreen : s.tagRed) }}>
                      {item.stock ? `In Stock (${item.stockQuantity})` : "Out of Stock"}
                    </span>
                    {item.color && <span style={s.tag}>{item.color}</span>}
                    {item.size && <span style={s.tag}>{item.size}</span>}
                  </div>
                </div>

                {/* Actions */}
                <div style={s.cardFooter}>
                  <Link to={`/admin/product/update/${item.id}`} style={s.editBtn}>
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
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 },
  card: { background: "#fff", borderRadius: 14, overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", display: "flex", flexDirection: "column" },
  imgWrap: { position: "relative", height: 180, background: "#f8fafc" },
  img: { width: "100%", height: "100%", objectFit: "cover" },
  noImg: { width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" },
  badge: { position: "absolute", top: 10, right: 10, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 },
  badgeGreen: { background: "#dcfce7", color: "#16a34a" },
  badgeRed: { background: "#fee2e2", color: "#dc2626" },
  cardBody: { padding: "14px 16px", flex: 1 },
  productName: { margin: "0 0 4px", fontWeight: 700, fontSize: 15, color: "#1e293b", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  meta: { margin: "0 0 10px", fontSize: 12, color: "#94a3b8" },
  priceRow: { display: "flex", alignItems: "center", gap: 8, marginBottom: 10 },
  finalPrice: { fontWeight: 700, fontSize: 16, color: "#1e293b" },
  basePrice: { fontSize: 12, color: "#94a3b8", textDecoration: "line-through" },
  discount: { fontSize: 11, color: "#16a34a", fontWeight: 600, background: "#dcfce7", padding: "2px 7px", borderRadius: 20 },
  tagRow: { display: "flex", flexWrap: "wrap", gap: 6 },
  tag: { fontSize: 11, padding: "3px 9px", borderRadius: 20, background: "#f1f5f9", color: "#475569", fontWeight: 500 },
  tagGreen: { background: "#dcfce7", color: "#16a34a" },
  tagRed: { background: "#fee2e2", color: "#dc2626" },
  cardFooter: { display: "flex", borderTop: "1px solid #f1f5f9" },
  editBtn: {
    flex: 1, padding: "11px 0", textAlign: "center", background: "#eff6ff",
    color: "#3b82f6", fontWeight: 600, fontSize: 13, textDecoration: "none",
    borderRight: "1px solid #f1f5f9",
  },
  deleteBtn: {
    flex: 1, padding: "11px 0", textAlign: "center", background: "#fff5f5",
    color: "#ef4444", fontWeight: 600, fontSize: 13, border: "none", cursor: "pointer",
  },
};
