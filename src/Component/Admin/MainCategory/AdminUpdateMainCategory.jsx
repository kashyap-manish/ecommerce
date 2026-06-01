import React, { useEffect, useState } from 'react'
import Sidebar from '../../Sidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import formValidators from '../../Validator/formValidators'
import imageValidators from '../../Validator/imageValidators'

export default function AdminUpdateMainCategory() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [allData, setAllData] = useState([])
    const [data, setData] = useState({ name: "", pic: "", active: true })
    const [errors, setErrors] = useState({ name: "", pic: "" })
    const [preview, setPreview] = useState(null)
    const [show, setShow] = useState(false)
    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(true)

    useEffect(() => {
        (async () => {
            let res = await fetch(`${process.env.REACT_APP_SERVER}/maincategory`, {
                headers: { "content-type": "application/json" }
            })
            res = await res.json()
            setAllData(res)
            const current = res.find(x => x.id === id)
            if (current) setData(current)
            setFetching(false)
        })()
    }, [])

    function getInputData(e) {
        const { name, files, value } = e.target
        if (name === "active") {
            setData(old => ({ ...old, active: value === "1" }))
            return
        }
        setErrors(old => ({ ...old, [name]: files ? imageValidators(e) : formValidators(e) }))
        if (files) {
            setData(old => ({ ...old, pic: "/maincategory/" + files[0].name }))
            setPreview(URL.createObjectURL(files[0]))
        } else {
            setData(old => ({ ...old, [name]: value }))
        }
    }

    async function postData(e) {
        e.preventDefault()
        const error = Object.values(errors).find(x => x !== "")
        if (error) { setShow(true); return }

        const exists = allData.find(x => x.name.toLowerCase() === data.name.toLowerCase() && x.id !== id)
        if (exists) {
            setErrors(old => ({ ...old, name: "Main category already exists" }))
            setShow(true)
            return
        }

        setLoading(true)
        let res = await fetch(`${process.env.REACT_APP_SERVER}/maincategory/${id}`, {
            method: "PUT",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(data)
        })
        res = await res.json()
        setLoading(false)
        if (res) navigate("/admin/maincategory")
        else alert("Something went wrong")
    }

    const currentImage = preview || (data.pic ? `${process.env.REACT_APP_SERVER}${data.pic}` : null)

    if (fetching) return (
        <div style={s.page}>
            <Sidebar />
            <div style={{ ...s.main, ...s.center }}>
                <i className="fas fa-spinner fa-spin" style={{ fontSize: 32, color: '#e94560' }} />
            </div>
        </div>
    )

    return (
        <div style={s.page}>
            <Sidebar />
            <div style={s.main}>

                {/* Header */}
                <div style={s.header}>
                    <div>
                        <h4 style={s.title}>Update Main Category</h4>
                        <p style={s.subtitle}>Edit the details of this category</p>
                    </div>
                    <Link to="/admin/maincategory" style={s.backBtn}>
                        <i className="fas fa-arrow-left" style={{ marginRight: 8 }} />
                        Back
                    </Link>
                </div>

                {/* Form Card */}
                <div style={s.card}>
                    <form onSubmit={postData}>

                        {/* ID */}
                        <div style={s.field}>
                            <label style={s.label}>Category ID</label>
                            <input type="text" value={id} readOnly style={{ ...s.input, background: '#f5f5f5', color: '#888', cursor: 'not-allowed' }} />
                        </div>

                        {/* Name */}
                        <div style={s.field}>
                            <label style={s.label}>Category Name <span style={s.req}>*</span></label>
                            <input
                                type="text"
                                name="name"
                                value={data.name || ""}
                                placeholder="e.g. Electronics"
                                onChange={getInputData}
                                style={{ ...s.input, ...(show && errors.name ? s.inputError : {}) }}
                            />
                            {show && errors.name && <p style={s.errText}><i className="fas fa-exclamation-circle" style={{ marginRight: 5 }} />{errors.name}</p>}
                        </div>

                        {/* Image + Preview row */}
                        <div style={s.row}>
                            <div style={{ flex: 1 }}>
                                <label style={s.label}>Category Image <span style={s.req}>*</span></label>
                                <label style={{ ...s.fileLabel, ...(show && errors.pic ? s.fileLabelError : {}) }}>
                                    <i className="fas fa-cloud-upload-alt" style={{ fontSize: 22, color: '#aaa', marginBottom: 6 }} />
                                    <span style={{ fontSize: 13, color: '#888' }}>
                                        {preview ? data.pic.split("/").pop() : "Click to replace image"}
                                    </span>
                                    <span style={{ fontSize: 11, color: '#bbb', marginTop: 3 }}>Leave unchanged to keep current image</span>
                                    <input type="file" name="pic" accept="image/*" onChange={getInputData} style={{ display: 'none' }} />
                                </label>
                                {show && errors.pic && <p style={s.errText}><i className="fas fa-exclamation-circle" style={{ marginRight: 5 }} />{errors.pic}</p>}
                            </div>

                            {/* Preview */}
                            <div style={s.previewBox}>
                                {currentImage
                                    ? <img src={currentImage} alt="preview" style={s.previewImg} />
                                    : <div style={s.previewPlaceholder}>
                                        <i className="fas fa-image" style={{ fontSize: 32, color: '#ccc' }} />
                                        <span style={{ fontSize: 12, color: '#bbb', marginTop: 6 }}>Preview</span>
                                      </div>
                                }
                                {preview && (
                                    <div style={s.newBadge}>New</div>
                                )}
                            </div>
                        </div>

                        {/* Status */}
                        <div style={s.field}>
                            <label style={s.label}>Status <span style={s.req}>*</span></label>
                            <div style={s.toggleRow}>
                                {[{ val: "1", label: "Active" }, { val: "0", label: "Inactive" }].map(opt => (
                                    <label key={opt.val} style={{ ...s.toggleOption, ...(String(data.active ? "1" : "0") === opt.val ? s.toggleSelected : {}) }}>
                                        <input
                                            type="radio"
                                            name="active"
                                            value={opt.val}
                                            checked={String(data.active ? "1" : "0") === opt.val}
                                            onChange={getInputData}
                                            style={{ display: 'none' }}
                                        />
                                        <i className={`fas ${opt.val === "1" ? "fa-check-circle" : "fa-times-circle"}`} style={{ marginRight: 6 }} />
                                        {opt.label}
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Submit */}
                        <button type="submit" style={s.submitBtn} disabled={loading}>
                            {loading
                                ? <><i className="fas fa-spinner fa-spin" style={{ marginRight: 8 }} />Updating...</>
                                : <><i className="fas fa-save" style={{ marginRight: 8 }} />Update Category</>
                            }
                        </button>

                    </form>
                </div>

            </div>
        </div>
    )
}

const s = {
    page:               { display: 'flex', minHeight: '100vh', background: '#f0f2f8' },
    main:               { flex: 1, padding: '32px 28px' },
    center:             { display: 'flex', alignItems: 'center', justifyContent: 'center' },
    header:             { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
    title:              { margin: 0, fontWeight: 700, fontSize: 22, color: '#1a1a2e' },
    subtitle:           { margin: '4px 0 0', color: '#888', fontSize: 13 },
    backBtn:            { display: 'flex', alignItems: 'center', background: '#1a1a2e', color: '#fff', padding: '10px 20px', borderRadius: 8, textDecoration: 'none', fontWeight: 600, fontSize: 14 },
    card:               { background: '#fff', borderRadius: 14, boxShadow: '0 2px 20px rgba(0,0,0,0.07)', padding: '32px 28px', maxWidth: 700 },
    field:              { marginBottom: 22 },
    label:              { display: 'block', fontWeight: 600, fontSize: 13, color: '#444', marginBottom: 8 },
    req:                { color: '#e94560' },
    input:              { width: '100%', padding: '11px 14px', borderRadius: 8, border: '1.5px solid #dde', fontSize: 14, outline: 'none', boxSizing: 'border-box', transition: 'border .2s' },
    inputError:         { border: '1.5px solid #e94560' },
    errText:            { color: '#e94560', fontSize: 12, marginTop: 6, marginBottom: 0 },
    row:                { display: 'flex', gap: 20, marginBottom: 22, alignItems: 'flex-start' },
    fileLabel:          { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px dashed #dde', borderRadius: 10, padding: '24px 16px', cursor: 'pointer', transition: 'border .2s', width: '100%', boxSizing: 'border-box' },
    fileLabelError:     { border: '2px dashed #e94560' },
    previewBox:         { position: 'relative', width: 130, height: 110, borderRadius: 10, overflow: 'hidden', border: '1.5px solid #eee', flexShrink: 0 },
    previewImg:         { width: '100%', height: '100%', objectFit: 'cover' },
    previewPlaceholder: { width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#fafafa' },
    newBadge:           { position: 'absolute', top: 6, right: 6, background: '#e94560', color: '#fff', fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 20 },
    toggleRow:          { display: 'flex', gap: 12 },
    toggleOption:       { display: 'flex', alignItems: 'center', padding: '10px 20px', borderRadius: 8, border: '1.5px solid #dde', cursor: 'pointer', fontSize: 14, fontWeight: 500, color: '#666', transition: 'all .2s' },
    toggleSelected:     { border: '1.5px solid #1a1a2e', background: '#1a1a2e', color: '#fff' },
    submitBtn:          { width: '100%', padding: '13px', background: '#e94560', color: '#fff', border: 'none', borderRadius: 9, fontWeight: 700, fontSize: 15, cursor: 'pointer', marginTop: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' },
}
