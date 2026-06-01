import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../../Sidebar";
import { getContactUs, deleteContactUs } from "../../../Redux/ActionCreators/ContactUsActionCreators";

export default function AdminContactUs() {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.ContactUsStateData);
  const messages = Array.isArray(data) ? data : [];

  const [search, setSearch]     = useState("");
  const [viewItem, setViewItem] = useState(null);

  useEffect(() => { dispatch(getContactUs()); }, [messages.length]);

  const filtered = messages.filter((m) => {
    const q = search.toLowerCase();
    return (
      m.name?.toLowerCase().includes(q) ||
      m.email?.toLowerCase().includes(q) ||
      m.subject?.toLowerCase().includes(q) ||
      m.message?.toLowerCase().includes(q)
    );
  });

  function handleDelete(id) {
    if (window.confirm("Delete this message?")) {
      dispatch(deleteContactUs({ id }));
      if (viewItem?.id === id) setViewItem(null);
    }
  }

  function handleExport() {
    const csv = [
      "ID,Name,Email,Phone,Subject,Message",
      ...filtered.map((m) =>
        `${m.id},"${m.name}","${m.email}","${m.phone || ""}","${m.subject || ""}","${(m.message || "").replace(/"/g, '""')}"`
      ),
    ].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "contact-messages.csv";
    a.click();
  }

  function getInitials(name) {
    if (!name) return "?";
    return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
  }

  const avatarColors = ["#6366f1", "#10b981", "#f59e0b", "#3b82f6", "#ec4899", "#8b5cf6", "#14b8a6"];
  function getColor(id) {
    const num = parseInt(String(id).replace(/\D/g, "").slice(-3) || "0");
    return avatarColors[num % avatarColors.length];
  }

  return (
    <div style={s.page}>
      <div style={s.sidebar}><Sidebar /></div>
      <div style={s.main}>

        {/* Header */}
        <div style={s.header}>
          <div>
            <h4 style={s.title}>Contact Us</h4>
            <p style={s.subtitle}>All customer enquiries and messages</p>
          </div>
          <button onClick={handleExport} style={s.exportBtn}>
            <i className="fa fa-download" style={{ marginRight: 8 }} />Export CSV
          </button>
        </div>

        {/* Stats */}
        <div style={s.statsRow}>
          {[
            { label: "Total Messages", value: messages.length,  icon: "fa-envelope",      bg: "#ede9fe", color: "#6366f1", border: "#6366f1" },
            { label: "This Week",      value: messages.slice(-7).length, icon: "fa-calendar-week", bg: "#dbeafe", color: "#2563eb", border: "#3b82f6" },
            { label: "Unique Senders", value: new Set(messages.map((m) => m.email)).size, icon: "fa-users", bg: "#d1fae5", color: "#059669", border: "#10b981" },
            { label: "With Phone",     value: messages.filter((m) => m.phone).length, icon: "fa-phone", bg: "#fef3c7", color: "#d97706", border: "#f59e0b" },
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
              placeholder="Search by name, email, subject or message..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <p style={s.resultCount}>{filtered.length} result{filtered.length !== 1 ? "s" : ""}</p>
        </div>

        {/* Table */}
        <div style={s.tableWrap}>
          {filtered.length === 0 ? (
            <div style={s.empty}>
              <i className="fa fa-envelope-open" style={{ fontSize: 48, color: "#cbd5e1", marginBottom: 12 }} />
              <p style={{ color: "#94a3b8", margin: 0 }}>No messages found</p>
            </div>
          ) : (
            <table style={s.table}>
              <thead>
                <tr style={s.thead}>
                  {["#", "Sender", "Contact", "Subject", "Message", "Actions"].map((h, i) => (
                    <th key={h} style={{ ...s.th, ...(i === 5 ? { textAlign: "right" } : {}) }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((m, idx) => (
                  <tr key={m.id} style={s.tr}>
                    <td style={{ ...s.td, color: "#94a3b8", width: 40 }}>{idx + 1}</td>

                    {/* Sender */}
                    <td style={s.td}>
                      <div style={s.userCell}>
                        <div style={{ ...s.avatar, background: getColor(m.id) }}>
                          {getInitials(m.name)}
                        </div>
                        <div>
                          <p style={{ margin: "0 0 2px", fontWeight: 600, fontSize: 14 }}>{m.name || "—"}</p>
                          <p style={{ margin: 0, fontSize: 12, color: "#94a3b8" }}>{m.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td style={{ ...s.td, color: "#64748b", fontSize: 13 }}>
                      {m.phone
                        ? <span><i className="fa fa-phone" style={{ marginRight: 6, color: "#94a3b8" }} />{m.phone}</span>
                        : <span style={{ color: "#cbd5e1" }}>—</span>}
                    </td>

                    {/* Subject */}
                    <td style={{ ...s.td, fontSize: 13, maxWidth: 160 }}>
                      <span style={s.truncate}>{m.subject || <span style={{ color: "#cbd5e1" }}>—</span>}</span>
                    </td>

                    {/* Message preview */}
                    <td style={{ ...s.td, fontSize: 13, color: "#64748b", maxWidth: 220 }}>
                      <span style={s.truncate}>{m.message || <span style={{ color: "#cbd5e1" }}>—</span>}</span>
                    </td>

                    {/* Actions */}
                    <td style={{ ...s.td, textAlign: "right" }}>
                      <div style={s.actionGroup}>
                        <button style={s.viewBtn} onClick={() => setViewItem(m)} title="View message">
                          <i className="fa fa-eye" />
                        </button>
                        {m.email && (
                          <a href={`mailto:${m.email}`} style={s.replyBtn} title="Reply via email">
                            <i className="fa fa-reply" />
                          </a>
                        )}
                        <button style={s.deleteBtn} onClick={() => handleDelete(m.id)} title="Delete">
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
              <div style={{ ...s.avatar, ...s.modalAvatar, background: getColor(viewItem.id) }}>
                {getInitials(viewItem.name)}
              </div>
              <div>
                <h5 style={s.modalName}>{viewItem.name || "—"}</h5>
                <p style={{ margin: 0, fontSize: 13, color: "#94a3b8" }}>{viewItem.email}</p>
              </div>
            </div>

            <div style={s.modalDivider} />

            <div style={s.modalBody}>
              {[
                { icon: "fa-id-badge",       label: "ID",      value: viewItem.id },
                { icon: "fa-phone",          label: "Phone",   value: viewItem.phone || "Not provided" },
                { icon: "fa-tag",            label: "Subject", value: viewItem.subject || "No subject" },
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

              {/* Full message */}
              <div style={s.messageBox}>
                <p style={s.modalRowLabel}>Message</p>
                <p style={s.messageText}>{viewItem.message || "No message content."}</p>
              </div>
            </div>

            <div style={s.modalDivider} />

            <div style={s.modalFooter}>
              {viewItem.email && (
                <a href={`mailto:${viewItem.email}`} style={s.replyBtnFull}>
                  <i className="fa fa-reply" style={{ marginRight: 8 }} />Reply
                </a>
              )}
              <button style={s.deleteBtnFull} onClick={() => handleDelete(viewItem.id)}>
                <i className="fa fa-trash" style={{ marginRight: 8 }} />Delete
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
  statCard: { background: "#fff", borderRadius: 14, padding: "20px", boxShadow: "0 1px 6px rgba(0,0,0,0.06)", display: "flex", alignItems: "center", gap: 16 },
  statIcon:  { width: 48, height: 48, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  statValue: { margin: 0, fontWeight: 700, fontSize: 24, color: "#1e293b" },
  statLabel: { margin: "2px 0 0", fontSize: 12, color: "#94a3b8", fontWeight: 500 },

  toolbar:     { display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" },
  searchWrap:  { position: "relative", flex: 1, minWidth: 240 },
  searchIcon:  { position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#94a3b8", fontSize: 13 },
  searchInput: { width: "100%", padding: "10px 14px 10px 38px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none", background: "#fff", boxSizing: "border-box" },
  resultCount: { margin: 0, fontSize: 13, color: "#94a3b8", whiteSpace: "nowrap" },

  tableWrap: { background: "#fff", borderRadius: 14, boxShadow: "0 1px 6px rgba(0,0,0,0.06)", overflow: "hidden" },
  table:     { width: "100%", borderCollapse: "collapse" },
  thead:     { background: "#f8fafc" },
  th:        { padding: "14px 20px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid #f1f5f9" },
  tr:        { borderBottom: "1px solid #f8fafc" },
  td:        { padding: "14px 20px", fontSize: 14, color: "#1e293b", verticalAlign: "middle" },

  userCell: { display: "flex", alignItems: "center", gap: 12 },
  avatar:   { width: 38, height: 38, borderRadius: "50%", color: "#fff", fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  truncate: { display: "block", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },

  actionGroup: { display: "flex", gap: 6, justifyContent: "flex-end" },
  viewBtn:   { width: 32, height: 32, borderRadius: 8, border: "none", cursor: "pointer", background: "#f1f5f9", color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center" },
  replyBtn:  { width: 32, height: 32, borderRadius: 8, border: "none", cursor: "pointer", background: "#d1fae5", color: "#059669", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" },
  deleteBtn: { width: 32, height: 32, borderRadius: 8, border: "none", cursor: "pointer", background: "#fff5f5", color: "#ef4444", display: "flex", alignItems: "center", justifyContent: "center" },

  empty: { padding: "80px 0", display: "flex", flexDirection: "column", alignItems: "center" },

  overlay:    { position: "fixed", inset: 0, background: "rgba(15,23,42,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal:      { background: "#fff", borderRadius: 16, width: "100%", maxWidth: 460, boxShadow: "0 20px 60px rgba(0,0,0,0.2)", position: "relative", overflow: "hidden" },
  modalClose: { position: "absolute", top: 16, right: 16, width: 32, height: 32, borderRadius: "50%", border: "none", background: "#f1f5f9", color: "#64748b", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" },
  modalHeader:  { display: "flex", alignItems: "center", gap: 16, padding: "28px 28px 20px" },
  modalAvatar:  { width: 56, height: 56, fontSize: 20 },
  modalName:    { margin: "0 0 4px", fontWeight: 700, fontSize: 18, color: "#1e293b" },
  modalDivider: { height: 1, background: "#f1f5f9", margin: "0 28px" },
  modalBody:    { padding: "20px 28px", display: "flex", flexDirection: "column", gap: 14 },
  modalRow:     { display: "flex", alignItems: "flex-start", gap: 14 },
  modalRowIcon: { width: 36, height: 36, borderRadius: 10, background: "#ede9fe", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  modalRowLabel: { margin: "0 0 2px", fontSize: 11, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" },
  modalRowValue: { margin: 0, fontSize: 14, color: "#1e293b", fontWeight: 500 },
  messageBox:   { background: "#f8fafc", borderRadius: 10, padding: "14px 16px", border: "1px solid #f1f5f9" },
  messageText:  { margin: "6px 0 0", fontSize: 14, color: "#334155", lineHeight: 1.6, whiteSpace: "pre-wrap" },
  modalFooter:  { display: "flex", gap: 10, padding: "20px 28px" },
  replyBtnFull: { flex: 1, padding: "11px", borderRadius: 10, border: "none", cursor: "pointer", background: "#d1fae5", color: "#059669", fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" },
  deleteBtnFull:{ flex: 1, padding: "11px", borderRadius: 10, border: "none", cursor: "pointer", background: "#fff5f5", color: "#ef4444", fontWeight: 600, fontSize: 13 },
};
