import React, { useEffect, useState } from 'react'
import Sidebar from '../../Sidebar'
import { Link } from 'react-router-dom'

export default function AdminMainCategory() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')

    async function getAPIData() {
        try {
            let res = await fetch(`${process.env.REACT_APP_SERVER}/maincategory`, {
                headers: { "content-type": "application/json" }
            })
            res = await res.json()
            setData(res || [])
        } catch { alert("Something went wrong") }
        finally { setLoading(false) }
    }

    async function deleteRecord(id) {
        if (!window.confirm("Are you sure you want to delete this category?")) return
        await fetch(`${process.env.REACT_APP_SERVER}/maincategory/${id}`, {
            method: "DELETE",
            headers: { "content-type": "application/json" }
        })
        getAPIData()
    }

    useEffect(() => { getAPIData() }, [])

    const filtered = data.filter(i => i.name?.toLowerCase().includes(search.toLowerCase()))

    return (
        <div style={s.page}>
            <Sidebar />
            <div style={s.main}>

                {/* Header */}
                <div style={s.header}>
                    <div>
                        <h4 style={s.title}>Main Categories</h4>
                        <p style={s.subtitle}>{data.length} total categories</p>
                    </div>
                    <Link to="/admin/maincategory/create" style={s.addBtn}>
                        <i className="fas fa-plus" style={{ marginRight: 8 }} />
                        Add Category
                    </Link>
                </div>

                {/* Search */}
                <div style={s.searchWrap}>
                    <i className="fas fa-search" style={s.searchIcon} />
                    <input
                        style={s.searchInput}
                        placeholder="Search categories..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                {/* Table */}
                <div style={s.card}>
                    {loading ? (
                        <div style={s.center}><i className="fas fa-spinner fa-spin" style={{ fontSize: 28, color: '#e94560' }} /></div>
                    ) : filtered.length === 0 ? (
                        <div style={s.center}>
                            <i className="fas fa-layer-group" style={{ fontSize: 40, color: '#ccc', marginBottom: 12 }} />
                            <p style={{ color: '#999' }}>No categories found</p>
                        </div>
                    ) : (
                        <table style={s.table}>
                            <thead>
                                <tr style={s.thead}>
                                    <th style={s.th}>#</th>
                                    <th style={s.th}>Image</th>
                                    <th style={s.th}>Name</th>
                                    <th style={s.th}>Status</th>
                                    <th style={{ ...s.th, textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((item, index) => (
                                    <tr key={item.id} style={s.tr}
                                        onMouseEnter={e => e.currentTarget.style.background = '#f8f9ff'}
                                        onMouseLeave={e => e.currentTarget.style.background = '#fff'}
                                    >
                                        <td style={s.td}><span style={s.indexBadge}>{index + 1}</span></td>
                                        <td style={s.td}>
                                            <a href={`${process.env.REACT_APP_SERVER}${item.pic}`} target="_blank" rel="noreferrer">
                                                <img
                                                    src={`${process.env.REACT_APP_SERVER}${item.pic}`}
                                                    alt={item.name}
                                                    style={s.img}
                                                />
                                            </a>
                                        </td>
                                        <td style={s.td}><span style={s.name}>{item.name}</span></td>
                                        <td style={s.td}>
                                            <span style={item.active ? s.badgeActive : s.badgeInactive}>
                                                {item.active ? "Active" : "Inactive"}
                                            </span>
                                        </td>
                                        <td style={{ ...s.td, textAlign: 'right' }}>
                                            <Link to={`/admin/maincategory/update/${item.id}`} style={s.editBtn}>
                                                <i className="fas fa-edit" />
                                            </Link>
                                            <button style={s.deleteBtn} onClick={() => deleteRecord(item.id)}>
                                                <i className="fas fa-trash" />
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
    )
}

const s = {
    page:         { display: 'flex', minHeight: '100vh', background: '#f0f2f8' },
    main:         { flex: 1, padding: '32px 28px' },
    header:       { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    title:        { margin: 0, fontWeight: 700, fontSize: 22, color: '#1a1a2e' },
    subtitle:     { margin: '4px 0 0', color: '#888', fontSize: 13 },
    addBtn:       { display: 'flex', alignItems: 'center', background: '#e94560', color: '#fff', padding: '10px 20px', borderRadius: 8, textDecoration: 'none', fontWeight: 600, fontSize: 14 },
    searchWrap:   { position: 'relative', marginBottom: 20, maxWidth: 340 },
    searchIcon:   { position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#aaa', fontSize: 13 },
    searchInput:  { width: '100%', padding: '10px 12px 10px 36px', borderRadius: 8, border: '1px solid #dde', fontSize: 14, outline: 'none', boxSizing: 'border-box', background: '#fff' },
    card:         { background: '#fff', borderRadius: 12, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', overflow: 'hidden' },
    table:        { width: '100%', borderCollapse: 'collapse' },
    thead:        { background: '#1a1a2e' },
    th:           { padding: '14px 16px', color: 'rgba(255,255,255,0.75)', fontWeight: 600, fontSize: 13, textAlign: 'left' },
    tr:           { borderBottom: '1px solid #f0f0f0', background: '#fff', transition: 'background 0.15s' },
    td:           { padding: '12px 16px', fontSize: 14, color: '#333', verticalAlign: 'middle' },
    img:          { width: 70, height: 48, objectFit: 'cover', borderRadius: 6 },
    name:         { fontWeight: 600, color: '#1a1a2e' },
    indexBadge:   { background: '#f0f2f8', color: '#555', borderRadius: 6, padding: '3px 8px', fontSize: 12, fontWeight: 600 },
    badgeActive:  { background: '#e6f9f0', color: '#27ae60', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 600 },
    badgeInactive:{ background: '#fdecea', color: '#e74c3c', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 600 },
    editBtn:      { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: '#eef2ff', color: '#4361ee', border: 'none', borderRadius: 7, width: 34, height: 34, marginRight: 8, cursor: 'pointer', textDecoration: 'none', fontSize: 14 },
    deleteBtn:    { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: '#fdecea', color: '#e74c3c', border: 'none', borderRadius: 7, width: 34, height: 34, cursor: 'pointer', fontSize: 14 },
    center:       { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 60 },
}
