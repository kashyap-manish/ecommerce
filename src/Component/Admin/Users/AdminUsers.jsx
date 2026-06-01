import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../../Sidebar";
import { getUser, updateUser, deleteUser } from "../../../Redux/ActionCreators/UserActionCreators";

export default function AdminUsers() {
  const dispatch = useDispatch();
  const UserStateData = useSelector((state) => state.UserStateData);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | admin | user
  const [viewUser, setViewUser] = useState(null); // user detail modal
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    dispatch(getUser());
  }, [UserStateData.list?.length]);

  const all = Array.isArray(UserStateData.list) ? UserStateData.list : [];

  const filtered = all.filter((u) => {
    const matchSearch =
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === "all" || u.role === filter;
    return matchSearch && matchFilter;
  });

  const adminCount = all.filter((x) => x.role === "admin").length;
  const userCount = all.filter((x) => x.role === "user" || !x.role).length;

  function handleDelete(id) {
    if (window.confirm("Are you sure you want to remove this user?")) {
      dispatch(deleteUser({ id }));
      if (viewUser?.id === id) setViewUser(null);
    }
  }

  function handleRoleToggle(user) {
    const newRole = user.role === "admin" ? "user" : "admin";
    dispatch(updateUser({ ...user, role: newRole }));
  }

  function handleCopy(text, id) {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 1800);
  }

  function handleExport() {
    const csv = [
      "Name,Email,Phone,Role",
      ...filtered.map((u) => `${u.name},${u.email},${u.phone || ""},${u.role || "user"}`),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "users.csv";
    a.click();
    URL.revokeObjectURL(url);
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
            <h4 style={s.title}>Users</h4>
            <p style={s.subtitle}>Manage all registered users</p>
          </div>
          <button onClick={handleExport} style={s.exportBtn}>
            <i className="fa fa-download" style={{ marginRight: 8 }} />Export CSV
          </button>
        </div>

        {/* Stats */}
        <div style={s.statsRow}>
          <div style={{ ...s.statCard, borderTop: "3px solid #6366f1" }}>
            <div style={{ ...s.statIcon, background: "#ede9fe" }}>
              <i className="fa fa-users" style={{ color: "#6366f1", fontSize: 20 }} />
            </div>
            <div>
              <p style={s.statValue}>{all.length}</p>
              <p style={s.statLabel}>Total Users</p>
            </div>
          </div>
          <div style={{ ...s.statCard, borderTop: "3px solid #3b82f6" }}>
            <div style={{ ...s.statIcon, background: "#dbeafe" }}>
              <i className="fa fa-user" style={{ color: "#3b82f6", fontSize: 20 }} />
            </div>
            <div>
              <p style={s.statValue}>{userCount}</p>
              <p style={s.statLabel}>Customers</p>
            </div>
          </div>
          <div style={{ ...s.statCard, borderTop: "3px solid #ef4444" }}>
            <div style={{ ...s.statIcon, background: "#fee2e2" }}>
              <i className="fa fa-shield-alt" style={{ color: "#ef4444", fontSize: 20 }} />
            </div>
            <div>
              <p style={s.statValue}>{adminCount}</p>
              <p style={s.statLabel}>Admins</p>
            </div>
          </div>
          <div style={{ ...s.statCard, borderTop: "3px solid #10b981" }}>
            <div style={{ ...s.statIcon, background: "#d1fae5" }}>
              <i className="fa fa-percentage" style={{ color: "#10b981", fontSize: 20 }} />
            </div>
            <div>
              <p style={s.statValue}>
                {all.length ? Math.round((userCount / all.length) * 100) : 0}%
              </p>
              <p style={s.statLabel}>Customer Rate</p>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div style={s.toolbar}>
          <div style={s.searchWrap}>
            <i className="fa fa-search" style={s.searchIcon} />
            <input
              style={s.searchInput}
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div style={s.filterGroup}>
            {["all", "user", "admin"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{ ...s.filterBtn, ...(filter === f ? s.filterBtnActive : {}) }}
              >
                {f === "all" ? "All" : f === "user" ? "Customers" : "Admins"}
              </button>
            ))}
          </div>
          <p style={s.resultCount}>{filtered.length} result{filtered.length !== 1 ? "s" : ""}</p>
        </div>

        {/* Table */}
        <div style={s.tableWrap}>
          {filtered.length === 0 ? (
            <div style={s.empty}>
              <i className="fa fa-users" style={{ fontSize: 48, color: "#cbd5e1", marginBottom: 12 }} />
              <p style={{ color: "#94a3b8", margin: 0 }}>No users found</p>
            </div>
          ) : (
            <table style={s.table}>
              <thead>
                <tr style={s.thead}>
                  <th style={s.th}>#</th>
                  <th style={s.th}>User</th>
                  <th style={s.th}>Contact</th>
                  <th style={s.th}>Role</th>
                  <th style={s.th}>Address</th>
                  <th style={{ ...s.th, textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user, index) => (
                  <tr key={user.id} style={s.tr}>
                    <td style={{ ...s.td, color: "#94a3b8", width: 40 }}>{index + 1}</td>

                    {/* User cell */}
                    <td style={s.td}>
                      <div style={s.userCell}>
                        <div style={{ ...s.avatar, background: getColor(user.id) }}>
                          {getInitials(user.name)}
                        </div>
                        <div>
                          <p style={s.userName}>{user.name || "—"}</p>
                          <div style={s.emailRow}>
                            <span style={s.emailText}>{user.email}</span>
                            <button style={s.copyBtn} onClick={() => handleCopy(user.email, user.id)} title="Copy email">
                              <i className={`fa ${copied === user.id ? "fa-check" : "fa-copy"}`}
                                style={{ color: copied === user.id ? "#10b981" : "#94a3b8", fontSize: 12 }} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td style={{ ...s.td, color: "#64748b", fontSize: 13 }}>
                      {user.phone ? (
                        <span><i className="fa fa-phone" style={{ marginRight: 6, color: "#94a3b8" }} />{user.phone}</span>
                      ) : <span style={{ color: "#cbd5e1" }}>—</span>}
                    </td>

                    {/* Role badge */}
                    <td style={s.td}>
                      <span style={{ ...s.badge, ...(user.role === "admin" ? s.badgeRed : s.badgeBlue) }}>
                        <i className={`fa ${user.role === "admin" ? "fa-shield-alt" : "fa-user"}`}
                          style={{ fontSize: 10, marginRight: 5 }} />
                        {user.role === "admin" ? "Admin" : "Customer"}
                      </span>
                    </td>

                    {/* Address */}
                    <td style={{ ...s.td, color: "#64748b", fontSize: 13, maxWidth: 160 }}>
                      <span style={s.truncate}>{user.address || <span style={{ color: "#cbd5e1" }}>—</span>}</span>
                    </td>

                    {/* Actions */}
                    <td style={{ ...s.td, textAlign: "right" }}>
                      <div style={s.actionGroup}>
                        <button style={s.viewBtn} onClick={() => setViewUser(user)} title="View details">
                          <i className="fa fa-eye" />
                        </button>
                        <button
                          style={user.role === "admin" ? s.demoteBtn : s.promoteBtn}
                          onClick={() => handleRoleToggle(user)}
                          title={user.role === "admin" ? "Demote to Customer" : "Promote to Admin"}
                        >
                          <i className={`fa ${user.role === "admin" ? "fa-user-minus" : "fa-user-shield"}`} />
                        </button>
                        <button style={s.deleteBtn} onClick={() => handleDelete(user.id)} title="Delete user">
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
      {viewUser && (
        <div style={s.overlay} onClick={() => setViewUser(null)}>
          <div style={s.modal} onClick={(e) => e.stopPropagation()}>
            <button style={s.modalClose} onClick={() => setViewUser(null)}>
              <i className="fa fa-times" />
            </button>

            {/* Modal header */}
            <div style={s.modalHeader}>
              <div style={{ ...s.modalAvatar, background: getColor(viewUser.id) }}>
                {getInitials(viewUser.name)}
              </div>
              <div>
                <h5 style={s.modalName}>{viewUser.name || "—"}</h5>
                <span style={{ ...s.badge, ...(viewUser.role === "admin" ? s.badgeRed : s.badgeBlue) }}>
                  <i className={`fa ${viewUser.role === "admin" ? "fa-shield-alt" : "fa-user"}`}
                    style={{ fontSize: 10, marginRight: 5 }} />
                  {viewUser.role === "admin" ? "Admin" : "Customer"}
                </span>
              </div>
            </div>

            <div style={s.modalDivider} />

            {/* Details */}
            <div style={s.modalBody}>
              {[
                { icon: "fa-id-badge", label: "User ID", value: viewUser.id },
                { icon: "fa-envelope", label: "Email", value: viewUser.email },
                { icon: "fa-phone", label: "Phone", value: viewUser.phone || "Not provided" },
                { icon: "fa-map-marker-alt", label: "Address", value: viewUser.address || "Not provided" },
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

            {/* Modal actions */}
            <div style={s.modalFooter}>
              <button
                style={viewUser.role === "admin" ? s.demoteBtnFull : s.promoteBtnFull}
                onClick={() => { handleRoleToggle(viewUser); setViewUser(null); }}
              >
                <i className={`fa ${viewUser.role === "admin" ? "fa-user-minus" : "fa-user-shield"}`}
                  style={{ marginRight: 8 }} />
                {viewUser.role === "admin" ? "Demote to Customer" : "Promote to Admin"}
              </button>
              <button style={s.deleteBtnFull} onClick={() => handleDelete(viewUser.id)}>
                <i className="fa fa-trash" style={{ marginRight: 8 }} />Delete User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const s = {
  page: { display: "flex", minHeight: "100vh", background: "#f1f5f9" },
  sidebar: { flexShrink: 0 },
  main: { flex: 1, padding: "32px 28px", overflowY: "auto" },

  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 },
  title: { margin: 0, fontWeight: 700, fontSize: 24, color: "#1e293b" },
  subtitle: { margin: "4px 0 0", color: "#64748b", fontSize: 14 },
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
  statIcon: {
    width: 48, height: 48, borderRadius: 12,
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  statValue: { margin: 0, fontWeight: 700, fontSize: 24, color: "#1e293b" },
  statLabel: { margin: "2px 0 0", fontSize: 12, color: "#94a3b8", fontWeight: 500 },

  toolbar: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" },
  searchWrap: { position: "relative", flex: 1, minWidth: 240 },
  searchIcon: { position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#94a3b8", fontSize: 13 },
  searchInput: {
    width: "100%", padding: "10px 14px 10px 38px", borderRadius: 10,
    border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none",
    background: "#fff", boxSizing: "border-box",
  },
  filterGroup: { display: "flex", gap: 6 },
  filterBtn: {
    padding: "9px 16px", borderRadius: 8, border: "1.5px solid #e2e8f0",
    background: "#fff", color: "#64748b", fontWeight: 500, fontSize: 13, cursor: "pointer",
  },
  filterBtnActive: { background: "#6366f1", color: "#fff", border: "1.5px solid #6366f1" },
  resultCount: { margin: 0, fontSize: 13, color: "#94a3b8", whiteSpace: "nowrap" },

  tableWrap: { background: "#fff", borderRadius: 14, boxShadow: "0 1px 6px rgba(0,0,0,0.06)", overflow: "hidden" },
  table: { width: "100%", borderCollapse: "collapse" },
  thead: { background: "#f8fafc" },
  th: { padding: "14px 20px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid #f1f5f9" },
  tr: { borderBottom: "1px solid #f8fafc" },
  td: { padding: "14px 20px", fontSize: 14, color: "#1e293b", verticalAlign: "middle" },

  userCell: { display: "flex", alignItems: "center", gap: 12 },
  avatar: {
    width: 38, height: 38, borderRadius: "50%", color: "#fff",
    fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center",
    justifyContent: "center", flexShrink: 0,
  },
  userName: { margin: "0 0 2px", fontWeight: 600, fontSize: 14, color: "#1e293b" },
  emailRow: { display: "flex", alignItems: "center", gap: 4 },
  emailText: { fontSize: 12, color: "#94a3b8" },
  copyBtn: { background: "none", border: "none", cursor: "pointer", padding: "2px" },

  badge: {
    display: "inline-flex", alignItems: "center",
    padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600,
  },
  badgeBlue: { background: "#dbeafe", color: "#2563eb" },
  badgeRed: { background: "#fee2e2", color: "#dc2626" },

  truncate: { display: "block", maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },

  actionGroup: { display: "flex", gap: 6, justifyContent: "flex-end" },
  viewBtn: {
    width: 32, height: 32, borderRadius: 8, border: "none", cursor: "pointer",
    background: "#f1f5f9", color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center",
  },
  promoteBtn: {
    width: 32, height: 32, borderRadius: 8, border: "none", cursor: "pointer",
    background: "#dbeafe", color: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center",
  },
  demoteBtn: {
    width: 32, height: 32, borderRadius: 8, border: "none", cursor: "pointer",
    background: "#fef3c7", color: "#d97706", display: "flex", alignItems: "center", justifyContent: "center",
  },
  deleteBtn: {
    width: 32, height: 32, borderRadius: 8, border: "none", cursor: "pointer",
    background: "#fff5f5", color: "#ef4444", display: "flex", alignItems: "center", justifyContent: "center",
  },

  empty: { padding: "80px 0", display: "flex", flexDirection: "column", alignItems: "center" },

  // Modal
  overlay: {
    position: "fixed", inset: 0, background: "rgba(15,23,42,0.45)",
    display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
  },
  modal: {
    background: "#fff", borderRadius: 16, width: "100%", maxWidth: 440,
    boxShadow: "0 20px 60px rgba(0,0,0,0.2)", position: "relative", overflow: "hidden",
  },
  modalClose: {
    position: "absolute", top: 16, right: 16, width: 32, height: 32,
    borderRadius: "50%", border: "none", background: "#f1f5f9",
    color: "#64748b", cursor: "pointer", fontSize: 14,
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  modalHeader: { display: "flex", alignItems: "center", gap: 16, padding: "28px 28px 20px" },
  modalAvatar: {
    width: 60, height: 60, borderRadius: "50%", color: "#fff",
    fontWeight: 700, fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  modalName: { margin: "0 0 6px", fontWeight: 700, fontSize: 18, color: "#1e293b" },
  modalDivider: { height: 1, background: "#f1f5f9", margin: "0 28px" },
  modalBody: { padding: "20px 28px", display: "flex", flexDirection: "column", gap: 14 },
  modalRow: { display: "flex", alignItems: "flex-start", gap: 14 },
  modalRowIcon: {
    width: 36, height: 36, borderRadius: 10, background: "#ede9fe",
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  modalRowLabel: { margin: "0 0 2px", fontSize: 11, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" },
  modalRowValue: { margin: 0, fontSize: 14, color: "#1e293b", fontWeight: 500 },
  modalFooter: { display: "flex", gap: 10, padding: "20px 28px" },
  promoteBtnFull: {
    flex: 1, padding: "11px", borderRadius: 10, border: "none", cursor: "pointer",
    background: "#dbeafe", color: "#2563eb", fontWeight: 600, fontSize: 13,
  },
  demoteBtnFull: {
    flex: 1, padding: "11px", borderRadius: 10, border: "none", cursor: "pointer",
    background: "#fef3c7", color: "#d97706", fontWeight: 600, fontSize: 13,
  },
  deleteBtnFull: {
    flex: 1, padding: "11px", borderRadius: 10, border: "none", cursor: "pointer",
    background: "#fff5f5", color: "#ef4444", fontWeight: 600, fontSize: 13,
  },
};
