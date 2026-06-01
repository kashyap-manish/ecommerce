import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../../Sidebar";
import formValidators from "../../Validator/formValidators";
import imageValidators from "../../Validator/imageValidators";
import { createTestimonial, getTestimonial } from "../../../Redux/ActionCreators/TestimonialActionCreators";

export default function AdminCreateTestimonial() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const TestimonialStateData = useSelector((state) => state.TestimonialStateData);

  const [data, setData] = useState({ name: "", message: "", pic: "", active: true });
  const [errors, setErrors] = useState({
    name: "Name is required",
    message: "Message is required",
    pic: "Image is required",
  });
  const [show, setShow] = useState(false);
  const [preview, setPreview] = useState(null);

  function getInputData(e) {
    const { name } = e.target;
    const value = e.target.files ? "/testimonial/" + e.target.files[0].name : e.target.value;
    if (name !== "active") {
      setErrors((old) => ({ ...old, [name]: e.target.files ? imageValidators(e) : formValidators(e) }));
    }
    if (e.target.files && e.target.files[0]) {
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
    setData((old) => ({
      ...old,
      [name]: name === "active" ? value === "1" : value,
    }));
  }

  function postData(e) {
    e.preventDefault();
    if (Object.values(errors).find((x) => x !== "")) { setShow(true); return; }
    const exists = TestimonialStateData.find(
      (x) => x.name.toLowerCase() === data.name.toLowerCase()
    );
    if (exists) {
      setShow(true);
      setErrors((old) => ({ ...old, name: "Testimonial already exists" }));
      return;
    }
    dispatch(createTestimonial({ ...data }));
    navigate("/admin/testimonials");
  }

  useEffect(() => { dispatch(getTestimonial()); }, [TestimonialStateData.length]);

  return (
    <div style={s.page}>
      <div style={s.sidebar}><Sidebar /></div>
      <div style={s.main}>

        {/* Header */}
        <div style={s.header}>
          <div>
            <h4 style={s.title}>Create Testimonial</h4>
            <p style={s.subtitle}>Add a new customer testimonial</p>
          </div>
          <Link to="/admin/testimonials" style={s.backBtn}>
            <i className="fa fa-arrow-left" style={{ marginRight: 8 }} />Back
          </Link>
        </div>

        <form onSubmit={postData}>
          <div style={s.layout}>

            {/* Left — main fields */}
            <div style={s.leftCol}>
              <div style={s.card}>
                <p style={s.sectionTitle}>Testimonial Details</p>

                <div style={s.field}>
                  <label style={s.label}>Customer Name *</label>
                  <input
                    type="text" name="name" onChange={getInputData}
                    placeholder="e.g. John Doe"
                    style={{ ...s.input, ...(show && errors.name ? s.inputError : {}) }}
                  />
                  {show && errors.name && <span style={s.errText}>{errors.name}</span>}
                </div>

                <div style={s.field}>
                  <label style={s.label}>Message *</label>
                  <textarea
                    name="message" rows={5} onChange={getInputData}
                    placeholder="Write the customer's review here..."
                    style={{ ...s.input, resize: "vertical", ...(show && errors.message ? s.inputError : {}) }}
                  />
                  {show && errors.message && <span style={s.errText}>{errors.message}</span>}
                </div>

                <div style={s.field}>
                  <label style={s.label}>Status *</label>
                  <select name="active" onChange={getInputData} style={s.input}>
                    <option value="1">Active</option>
                    <option value="0">Inactive</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Right — image */}
            <div style={s.rightCol}>
              <div style={s.card}>
                <p style={s.sectionTitle}>Profile Photo</p>

                {/* Preview */}
                <div style={s.previewWrap}>
                  {preview ? (
                    <img src={preview} alt="preview" style={s.previewImg} />
                  ) : (
                    <div style={s.previewPlaceholder}>
                      <i className="fa fa-user" style={{ fontSize: 40, color: "#cbd5e1" }} />
                    </div>
                  )}
                </div>

                <div style={s.field}>
                  <label style={s.fileLabel}>
                    <i className="fa fa-cloud-upload-alt" style={{ marginRight: 8, fontSize: 16 }} />
                    {preview ? "Change Photo" : "Upload Photo"}
                    <input type="file" name="pic" onChange={getInputData} style={{ display: "none" }} accept="image/*" />
                  </label>
                  {show && errors.pic && <span style={s.errText}>{errors.pic}</span>}
                </div>
              </div>
            </div>
          </div>

          <button type="submit" style={s.submitBtn}>
            <i className="fa fa-plus" style={{ marginRight: 8 }} />Create Testimonial
          </button>
        </form>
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
  backBtn: {
    display: "inline-flex", alignItems: "center", background: "#fff",
    color: "#475569", padding: "10px 18px", borderRadius: 10, textDecoration: "none",
    fontWeight: 600, fontSize: 14, border: "1.5px solid #e2e8f0",
  },
  layout: { display: "grid", gridTemplateColumns: "1fr 300px", gap: 20, marginBottom: 20 },
  leftCol: {},
  rightCol: {},
  card: { background: "#fff", borderRadius: 14, padding: "24px", boxShadow: "0 1px 6px rgba(0,0,0,0.06)" },
  sectionTitle: { margin: "0 0 18px", fontWeight: 700, fontSize: 15, color: "#1e293b", borderBottom: "1px solid #f1f5f9", paddingBottom: 12 },
  field: { display: "flex", flexDirection: "column", marginBottom: 16 },
  label: { fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 },
  input: {
    padding: "10px 14px", borderRadius: 8, border: "1.5px solid #e2e8f0",
    fontSize: 14, outline: "none", background: "#fff", fontFamily: "inherit",
  },
  inputError: { border: "1.5px solid #ef4444" },
  errText: { fontSize: 12, color: "#ef4444", marginTop: 4 },
  previewWrap: { display: "flex", justifyContent: "center", marginBottom: 16 },
  previewImg: { width: 100, height: 100, borderRadius: "50%", objectFit: "cover", border: "3px solid #e0e7ff" },
  previewPlaceholder: {
    width: 100, height: 100, borderRadius: "50%", background: "#f1f5f9",
    display: "flex", alignItems: "center", justifyContent: "center",
    border: "2px dashed #e2e8f0",
  },
  fileLabel: {
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: "12px", border: "2px dashed #e2e8f0", borderRadius: 10,
    cursor: "pointer", color: "#64748b", fontSize: 13, fontWeight: 500,
    background: "#f8fafc",
  },
  submitBtn: {
    width: "100%", padding: "14px", background: "#6366f1", color: "#fff",
    border: "none", borderRadius: 10, fontWeight: 700, fontSize: 15,
    cursor: "pointer", marginBottom: 32, boxShadow: "0 2px 8px rgba(99,102,241,0.35)",
  },
};
