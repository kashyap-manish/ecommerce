import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../../Sidebar";
import { getCheckout, deleteCheckout, updateCheckout } from "../../../Redux/ActionCreators/CheckoutActionCreators";

const STATUS_COLORS = {
  pending:    { bg: "#fef3c7", color: "#d97706" },
  processing: { bg: "#dbeafe", color: "#2563eb" },
  shipped:    { bg: "#e0f2fe", color: "#0284c7" },
  delivered:  { bg: "#d1fae5", color: "#059669" },
  cancelled:  { bg: "#fee2e2", color: "#dc2626" },
};

const STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"];

export default function AdminCheckouts() {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.CheckoutStateData);
  const checkouts = Array.isArray(data) ? data : [];

  const [search, setSearch]       = useState("");
  const [filter, setFilter]       = useState("all");
  const [viewItem, setViewItem]   = useState(null);
  const [editStatus, setEditStatus] = useState(null); // { id, status }

  useEffect(() => { dispatch(getCheckout()); }, [checkouts.length]);

  const filtered = checkouts.filter((c) => {
    const q = search.toLowerCase();
    const matchSearch =
      c.name?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      String(c.id).includes(q);
    const matchFilter = filter === "all" || (c.status || "pending") === filter;
    return matchSearch && matchFilter;
  });

  const total    = checkouts.reduce((s, c) => s + (Number(c.total) || 0), 0);
  const delivered = checkouts.filter((c) => c.status === "delivered").length;
  const pending   = checkouts.filter((c) => !c.status || c.status === "pending").length;

  function handleDelete(id) {
    if (window.confirm("Delete this checkout order?")) {
      dispatch(deleteCheckout({ id }));
      if (viewItem?.id === id) setViewItem(null);
    }
  }

  const STATUS_LABEL_MAP = {
    pending: "Order is Placed",
    processing: "Order is Processing",
    shipped: "Order is Shipped",
    delivered: "Order is Delivered",
    cancelled: "Order is Cancelled",
  };

  function handleStatusSave() {
    if (!editStatus) return;
    const base = checkouts.find((c) => c.id === editStatus.id);
    dispatch(updateCheckout({ ...base, status: editStatus.status, orderStatus: STATUS_LABEL_MAP[editStatus.status] }));
    if (viewItem?.id === editStatus.id) setViewItem((v) => ({ ...v, status: editStatus.status, orderStatus: STATUS_LABEL_MAP[editStatus.status] }));
    setEditStatus(null);
  }

  function handleExport() {
    const csv = [
      "ID,Name,Email,Phone,Total,Status",
      ...filtered.map((c) =>
        `${c.id},"${c.name}","${c.email}","${c.phone || ""}",${c.total || 0},${c.status || "pending"}`
      ),
    ].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "checkouts.csv";
    a.click();
  }

  function StatusBadge({ status = "pending" }) {
    const st = STATUS_COLORS[status] || STATUS_COLORS.pending;
    return (
      <span style={{ ...s.badge, background: st.bg, color: st.color }}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  }

  return (
    <div style={s.page}>
      <div style={s.sidebar}><Sidebar /></div>
      <div style={s.main}>

        {/* Header */}
        <div style={s.header}>
          <div>
            <h4 style={s.title}>Checkouts</h4>
            <p style={s.subtitle}>Manage all customer orders</p>
          </div>
          <button onClick={handleExport} style={s.exportBtn}>
            <i className="fa fa-download" style={{ marginRight: 8 }} />Export CSV
          </button>
        </div>

        {/* Stats */}
        <div style={s.statsRow}>
          {[
            { label: "Total Orders",   value: checkouts.length, icon: "fa-shopping-bag", bg: "#ede9fe", color: "#6366f1", border: "#6366f1" },
            { label: "Revenue",        value: `$${total.toFixed(2)}`, icon: "fa-dollar-sign", bg: "#d1fae5", color: "#059669", border: "#10b981" },
            { label: "Delivered",      value: delivered, icon: "fa-check-circle", bg: "#d1fae5", color: "#059669", border: "#10b981" },
            { label: "Pending",        value: pending,   icon: "fa-clock",        bg: "#fef3c7", color: "#d97706", border: "#f59e0b" },
          ].map((st) => (
            <div key={st.label} style={{ ...s.statCard, borderTop: `3px solid ${st.border}` }}>
              <div style={{ ...s.statIcon, background: st.bg }}>
                <i className={`fa ${st.icon}`} style={{ color: st.color, fontSize: 20 }} />
              </div>
              <div>
                <p style={s.statValue}>{st.value}</p>
                <p style={s.statLabel}>{st.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div style={s.toolbar}>
          <div style={s.searchWrap}>
            <i className="fa fa-search" style={s.searchIcon} />
            <input
              style={s.searchInput}
              placeholder="Search by name, email or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div style={s.filterGroup}>
            {["all", ...STATUSES].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{ ...s.filterBtn, ...(filter === f ? s.filterBtnActive : {}) }}
              >
                {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <p style={s.resultCount}>{filtered.length} result{filtered.length !== 1 ? "s" : ""}</p>
        </div>

        {/* Table */}
        <div style={s.tableWrap}>
          {filtered.length === 0 ? (
            <div style={s.empty}>
              <i className="fa fa-shopping-bag" style={{ fontSize: 48, color: "#cbd5e1", marginBottom: 12 }} />
              <p style={{ color: "#94a3b8", margin: 0 }}>No orders found</p>
            </div>
          ) : (
            <table style={s.table}>
              <thead>
                <tr style={s.thead}>
                  {["#", "Order ID", "Customer", "Contact", "Total", "Status", "Actions"].map((h, i) => (
                    <th key={h} style={{ ...s.th, ...(i === 6 ? { textAlign: "right" } : {}) }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((c, idx) => (
                  <tr key={c.id} style={s.tr}>
                    <td style={{ ...s.td, color: "#94a3b8", width: 40 }}>{idx + 1}</td>
                    <td style={{ ...s.td, fontWeight: 600, color: "#6366f1", fontSize: 13 }}>#{c.id}</td>
                    <td style={s.td}>
                      <p style={{ margin: "0 0 2px", fontWeight: 600, fontSize: 14 }}>{c.name || "—"}</p>
                      <p style={{ margin: 0, fontSize: 12, color: "#94a3b8" }}>{c.email}</p>
                    </td>
                    <td style={{ ...s.td, color: "#64748b", fontSize: 13 }}>
                      {c.phone || <span style={{ color: "#cbd5e1" }}>—</span>}
                    </td>
                    <td style={{ ...s.td, fontWeight: 600 }}>
                      ${Number(c.total || 0).toFixed(2)}
                    </td>
                    <td style={s.td}><StatusBadge status={c.status} /></td>
                    <td style={{ ...s.td, textAlign: "right" }}>
                      <div style={s.actionGroup}>
                        <button style={s.viewBtn} onClick={() => setViewItem(c)} title="View details">
                          <i className="fa fa-eye" />
                        </button>
                        <button
                          style={s.editBtn}
                          onClick={() => setEditStatus({ id: c.id, status: c.status || "pending" })}
                          title="Update status"
                        >
                          <i className="fa fa-edit" />
                        </button>
                        <button style={s.deleteBtn} onClick={() => handleDelete(c.id)} title="Delete">
                          <i className="fa fa-trash" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {viewItem && (
        <div style={s.overlay} onClick={() => setViewItem(null)}>
          <div style={s.modal} onClick={(e) => e.stopPropagation()}>
            <button style={s.modalClose} onClick={() => setViewItem(null)}>
              <i className="fa fa-times" />
            </button>
            <div style={s.modalHeader}>
              <div style={s.modalIconWrap}>
                <i className="fa fa-shopping-bag" style={{ color: "#6366f1", fontSize: 22 }} />
              </div>
              <div>
                <h5 style={s.modalName}>Order #{viewItem.id}</h5>
                <StatusBadge status={viewItem.status} />
              </div>
            </div>
            <div style={s.modalDivider} />
            <div style={s.modalBody}>
              {[
                { icon: "fa-user",          label: "Customer",  value: viewItem.name },
                { icon: "fa-envelope",      label: "Email",     value: viewItem.email },
                { icon: "fa-phone",         label: "Phone",     value: viewItem.phone || "Not provided" },
                { icon: "fa-map-marker-alt",label: "Address",   value: viewItem.address || "Not provided" },
                { icon: "fa-dollar-sign",   label: "Total",     value: `$${Number(viewItem.total || 0).toFixed(2)}` },
                { icon: "fa-box",           label: "Items",     value: viewItem.items || "—" },
              ].map((row) => (
                <div key={row.label} style={s.modalRow}>
                  <div style={s.modalRowIcon}>
                    <i className={`fa ${row.icon}`} style={{ color: "#6366f1", fontSize: 14 }} />
                  </div>
                  <div>
                    <p style={s.modalRowLabel}>{row.label}</p>
                    <p style={s.modalRowValue}>{row.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={s.modalDivider} />
            <div style={s.modalFooter}>
              <button
                style={s.editBtnFull}
                onClick={() => { setViewItem(null); setEditStatus({ id: viewItem.id, status: viewItem.status || "pending" }); }}
              >
                <i className="fa fa-edit" style={{ marginRight: 8 }} />Update Status
              </button>
              <button style={s.deleteBtnFull} onClick={() => handleDelete(viewItem.id)}>
                <i className="fa fa-trash" style={{ marginRight: 8 }} />Delete Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Status Edit Modal */}
      {editStatus && (
        <div style={s.overlay} onClick={() => setEditStatus(null)}>
          <div style={{ ...s.modal, maxWidth: 360 }} onClick={(e) => e.stopPropagation()}>
            <button style={s.modalClose} onClick={() => setEditStatus(null)}>
              <i className="fa fa-times" />
            </button>
            <div style={{ padding: "28px 28px 20px" }}>
              <h5 style={{ ...s.modalName, marginBottom: 4 }}>Update Order Status</h5>
              <p style={{ margin: "0 0 20px", color: "#94a3b8", fontSize: 13 }}>Order #{editStatus.id}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {STATUSES.map((st) => {
                  const sc = STATUS_COLORS[st];
                  const active = editStatus.status === st;
                  return (
                    <button
                      key={st}
                      onClick={() => setEditStatus((p) => ({ ...p, status: st }))}
                      style={{
                        ...s.statusOption,
                        background: active ? sc.bg : "#f8fafc",
                        color: active ? sc.color : "#64748b",
                        border: `1.5px solid ${active ? sc.color : "#e2e8f0"}`,
                        fontWeight: active ? 700 : 500,
                      }}
                    >
                      {st.charAt(0).toUpperCase() + st.slice(1)}
                    </button>
                  );
                })}
              </div>
            </div>
            <div style={s.modalDivider} />
            <div style={{ padding: "16px 28px", display: "flex", gap: 10 }}>
              <button style={s.editBtnFull} onClick={handleStatusSave}>
                <i className="fa fa-check" style={{ marginRight: 8 }} />Save
              </button>
              <button style={{ ...s.deleteBtnFull, background: "#f1f5f9", color: "#64748b" }} onClick={() => setEditStatus(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const s = {
  page:    { display: "flex", minHeight: "100vh", background: "#f1f5f9" },
  sidebar: { flexShrink: 0 },
  main:    { flex: 1, padding: "32px 28px", overflowY: "auto" },

  header:    { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 },
  title:     { margin: 0, fontWeight: 700, fontSize: 24, color: "#1e293b" },
  subtitle:  { margin: "4px 0 0", color: "#64748b", fontSize: 14 },
  exportBtn: {
    display: "inline-flex", alignItems: "center", background: "#fff",
    color: "#475569", padding: "10px 18px", borderRadius: 10,
    fontWeight: 600, fontSize: 14, border: "1.5px solid #e2e8f0", cursor: "pointer",
  },

  statsRow: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 },
  statCard: {
    background: "#fff", borderRadius: 14, padding: "20px",
    boxShadow: "0 1px 6px rgba(0,0,0,0.06)", display: "flex", alignItems: "center", gap: 16,
  },
  statIcon:  { width: 48, height: 48, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  statValue: { margin: 0, fontWeight: 700, fontSize: 24, color: "#1e293b" },
  statLabel: { margin: "2px 0 0", fontSize: 12, color: "#94a3b8", fontWeight: 500 },

  toolbar:     { display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" },
  searchWrap:  { position: "relative", flex: 1, minWidth: 240 },
  searchIcon:  { position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#94a3b8", fontSize: 13 },
  searchInput: {
    width: "100%", padding: "10px 14px 10px 38px", borderRadius: 10,
    border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none",
    background: "#fff", boxSizing: "border-box",
  },
  filterGroup:     { display: "flex", gap: 6, flexWrap: "wrap" },
  filterBtn:       { padding: "9px 14px", borderRadius: 8, border: "1.5px solid #e2e8f0", background: "#fff", color: "#64748b", fontWeight: 500, fontSize: 13, cursor: "pointer" },
  filterBtnActive: { background: "#6366f1", color: "#fff", border: "1.5px solid #6366f1" },
  resultCount:     { margin: 0, fontSize: 13, color: "#94a3b8", whiteSpace: "nowrap" },

  tableWrap: { background: "#fff", borderRadius: 14, boxShadow: "0 1px 6px rgba(0,0,0,0.06)", overflow: "hidden" },
  table:     { width: "100%", borderCollapse: "collapse" },
  thead:     { background: "#f8fafc" },
  th:        { padding: "14px 20px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid #f1f5f9" },
  tr:        { borderBottom: "1px solid #f8fafc" },
  td:        { padding: "14px 20px", fontSize: 14, color: "#1e293b", verticalAlign: "middle" },

  badge: { display: "inline-flex", alignItems: "center", padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 },

  actionGroup: { display: "flex", gap: 6, justifyContent: "flex-end" },
  viewBtn:   { width: 32, height: 32, borderRadius: 8, border: "none", cursor: "pointer", background: "#f1f5f9", color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center" },
  editBtn:   { width: 32, height: 32, borderRadius: 8, border: "none", cursor: "pointer", background: "#dbeafe", color: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center" },
  deleteBtn: { width: 32, height: 32, borderRadius: 8, border: "none", cursor: "pointer", background: "#fff5f5", color: "#ef4444", display: "flex", alignItems: "center", justifyContent: "center" },

  empty: { padding: "80px 0", display: "flex", flexDirection: "column", alignItems: "center" },

  overlay:    { position: "fixed", inset: 0, background: "rgba(15,23,42,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal:      { background: "#fff", borderRadius: 16, width: "100%", maxWidth: 440, boxShadow: "0 20px 60px rgba(0,0,0,0.2)", position: "relative", overflow: "hidden" },
  modalClose: { position: "absolute", top: 16, right: 16, width: 32, height: 32, borderRadius: "50%", border: "none", background: "#f1f5f9", color: "#64748b", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" },
  modalHeader:  { display: "flex", alignItems: "center", gap: 16, padding: "28px 28px 20px" },
  modalIconWrap: { width: 60, height: 60, borderRadius: "50%", background: "#ede9fe", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  modalName:    { margin: "0 0 6px", fontWeight: 700, fontSize: 18, color: "#1e293b" },
  modalDivider: { height: 1, background: "#f1f5f9", margin: "0 28px" },
  modalBody:    { padding: "20px 28px", display: "flex", flexDirection: "column", gap: 14 },
  modalRow:     { display: "flex", alignItems: "flex-start", gap: 14 },
  modalRowIcon: { width: 36, height: 36, borderRadius: 10, background: "#ede9fe", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  modalRowLabel: { margin: "0 0 2px", fontSize: 11, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" },
  modalRowValue: { margin: 0, fontSize: 14, color: "#1e293b", fontWeight: 500 },
  modalFooter:   { display: "flex", gap: 10, padding: "20px 28px" },
  editBtnFull:   { flex: 1, padding: "11px", borderRadius: 10, border: "none", cursor: "pointer", background: "#dbeafe", color: "#2563eb", fontWeight: 600, fontSize: 13 },
  deleteBtnFull: { flex: 1, padding: "11px", borderRadius: 10, border: "none", cursor: "pointer", background: "#fff5f5", color: "#ef4444", fontWeight: 600, fontSize: 13 },

  statusOption: { padding: "11px 16px", borderRadius: 10, cursor: "pointer", fontSize: 14, textAlign: "left", transition: "all 0.15s" },
};
