import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../../Sidebar";
import {
  getNewsletter,
  deleteNewsletter,
} from "../../../Redux/ActionCreators/NewsletterActionCreators";

export default function AdminTrendyTreverse() {
  const dispatch = useDispatch();
  const NewsletterStateData = useSelector((state) => state.NewsletterStateData);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | inactive
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    dispatch(getNewsletter());
  }, [NewsletterStateData.length]);

  const all = Array.isArray(NewsletterStateData) ? NewsletterStateData : [];

  const filtered = all.filter((item) => {
    const matchSearch = item.email?.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === "all" ||
      (filter === "active" && item.active) ||
      (filter === "inactive" && !item.active);
    return matchSearch && matchFilter;
  });

  const activeCount = all.filter((x) => x.active).length;
  const inactiveCount = all.filter((x) => !x.active).length;

  function handleDelete(id) {
    if (window.confirm("Remove this subscriber?")) {
      dispatch(deleteNewsletter({ id }));
    }
  }

  function handleCopy(email, id) {
    navigator.clipboard.writeText(email);
    setCopied(id);
    setTimeout(() => setCopied(null), 1800);
  }

  function handleExport() {
    const csv = ["Email,Status", ...filtered.map((x) => `${x.email},${x.active ? "Active" : "Inactive"}`)].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "trendytreverse_subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div style={s.page}>
      <div style={s.sidebar}><Sidebar /></div>
      <div style={s.main}>

        {/* Header */}
        <div style={s.header}>
          <div>
            <h4 style={s.title}>TrendyTreverse</h4>
            <p style={s.subtitle}>Newsletter subscriber management</p>
          </div>
          <button onClick={handleExport} style={s.exportBtn}>
            <i className="fa fa-download" style={{ marginRight: 8 }} />
            Export CSV
          </button>
        </div>

        {/* Stats */}
        <div style={s.statsRow}>
          <div style={{ ...s.statCard, borderTop: "3px solid #6366f1" }}>
            <div style={s.statIcon} className="stat-icon-purple">
              <i className="fa fa-users" style={{ color: "#6366f1", fontSize: 20 }} />
            </div>
            <div>
              <p style={s.statValue}>{all.length}</p>
              <p style={s.statLabel}>Total Subscribers</p>
            </div>
          </div>
          <div style={{ ...s.statCard, borderTop: "3px solid #10b981" }}>
            <div style={{ ...s.statIcon, background: "#d1fae5" }}>
              <i className="fa fa-check-circle" style={{ color: "#10b981", fontSize: 20 }} />
            </div>
            <div>
              <p style={s.statValue}>{activeCount}</p>
              <p style={s.statLabel}>Active</p>
            </div>
          </div>
          <div style={{ ...s.statCard, borderTop: "3px solid #f59e0b" }}>
            <div style={{ ...s.statIcon, background: "#fef3c7" }}>
              <i className="fa fa-pause-circle" style={{ color: "#f59e0b", fontSize: 20 }} />
            </div>
            <div>
              <p style={s.statValue}>{inactiveCount}</p>
              <p style={s.statLabel}>Inactive</p>
            </div>
          </div>
          <div style={{ ...s.statCard, borderTop: "3px solid #3b82f6" }}>
            <div style={{ ...s.statIcon, background: "#dbeafe" }}>
              <i className="fa fa-percentage" style={{ color: "#3b82f6", fontSize: 20 }} />
            </div>
            <div>
              <p style={s.statValue}>
                {all.length ? Math.round((activeCount / all.length) * 100) : 0}%
              </p>
              <p style={s.statLabel}>Engagement Rate</p>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div style={s.toolbar}>
          <div style={s.searchWrap}>
            <i className="fa fa-search" style={s.searchIcon} />
            <input
              style={s.searchInput}
              placeholder="Search by email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div style={s.filterGroup}>
            {["all", "active", "inactive"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{ ...s.filterBtn, ...(filter === f ? s.filterBtnActive : {}) }}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <p style={s.resultCount}>{filtered.length} result{filtered.length !== 1 ? "s" : ""}</p>
        </div>

        {/* Table */}
        <div style={s.tableWrap}>
          {filtered.length === 0 ? (
            <div style={s.empty}>
              <i className="fa fa-envelope-open" style={{ fontSize: 48, color: "#cbd5e1", marginBottom: 12 }} />
              <p style={{ color: "#94a3b8", margin: 0 }}>No subscribers found</p>
            </div>
          ) : (
            <table style={s.table}>
              <thead>
                <tr style={s.thead}>
                  <th style={s.th}>#</th>
                  <th style={s.th}>Email Address</th>
                  <th style={s.th}>Status</th>
                  <th style={s.th}>Subscribed On</th>
                  <th style={{ ...s.th, textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item, index) => (
                  <tr key={item.id} style={s.tr}>
                    <td style={{ ...s.td, color: "#94a3b8", width: 48 }}>{index + 1}</td>
                    <td style={s.td}>
                      <div style={s.emailCell}>
                        <div style={s.emailAvatar}>
                          {item.email?.charAt(0).toUpperCase()}
                        </div>
                        <span style={s.emailText}>{item.email}</span>
                        <button
                          style={s.copyBtn}
                          onClick={() => handleCopy(item.email, item.id)}
                          title="Copy email"
                        >
                          <i className={`fa ${copied === item.id ? "fa-check" : "fa-copy"}`}
                            style={{ color: copied === item.id ? "#10b981" : "#94a3b8", fontSize: 13 }} />
                        </button>
                      </div>
                    </td>
                    <td style={s.td}>
                      <span style={{ ...s.badge, ...(item.active ? s.badgeGreen : s.badgeAmber) }}>
                        <span style={{ ...s.dot, background: item.active ? "#10b981" : "#f59e0b" }} />
                        {item.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td style={{ ...s.td, color: "#64748b", fontSize: 13 }}>
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
                        : "—"}
                    </td>
                    <td style={{ ...s.td, textAlign: "right" }}>
                      <button style={s.deleteBtn} onClick={() => handleDelete(item.id)}>
                        <i className="fa fa-trash" style={{ marginRight: 6 }} />
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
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
    fontWeight: 600, fontSize: 14, border: "1.5px solid #e2e8f0",
    cursor: "pointer",
  },

  statsRow: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 },
  statCard: {
    background: "#fff", borderRadius: 14, padding: "20px",
    boxShadow: "0 1px 6px rgba(0,0,0,0.06)", display: "flex",
    alignItems: "center", gap: 16,
  },
  statIcon: {
    width: 48, height: 48, borderRadius: 12, background: "#ede9fe",
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  statValue: { margin: 0, fontWeight: 700, fontSize: 24, color: "#1e293b" },
  statLabel: { margin: "2px 0 0", fontSize: 12, color: "#94a3b8", fontWeight: 500 },

  toolbar: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" },
  searchWrap: { position: "relative", flex: 1, minWidth: 220 },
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
  tr: { borderBottom: "1px solid #f8fafc", transition: "background 0.15s" },
  td: { padding: "14px 20px", fontSize: 14, color: "#1e293b", verticalAlign: "middle" },

  emailCell: { display: "flex", alignItems: "center", gap: 10 },
  emailAvatar: {
    width: 34, height: 34, borderRadius: "50%", background: "#ede9fe",
    color: "#6366f1", fontWeight: 700, fontSize: 14,
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  emailText: { fontWeight: 500, color: "#1e293b" },
  copyBtn: { background: "none", border: "none", cursor: "pointer", padding: "4px", marginLeft: 2 },

  badge: {
    display: "inline-flex", alignItems: "center", gap: 6,
    padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600,
  },
  badgeGreen: { background: "#dcfce7", color: "#16a34a" },
  badgeAmber: { background: "#fef3c7", color: "#d97706" },
  dot: { width: 6, height: 6, borderRadius: "50%", display: "inline-block" },

  deleteBtn: {
    padding: "7px 14px", background: "#fff5f5", color: "#ef4444",
    border: "1.5px solid #fee2e2", borderRadius: 8, fontWeight: 600,
    fontSize: 12, cursor: "pointer",
  },

  empty: { padding: "80px 0", display: "flex", flexDirection: "column", alignItems: "center" },
};
