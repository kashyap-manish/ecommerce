import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../../Sidebar";
import formValidators from "../../Validator/formValidators";
import imageValidators from "../../Validator/imageValidators";
import { getProduct, updateProduct } from "../../../Redux/ActionCreators/ProductActionCreators";
import { getMaincategory } from "../../../Redux/ActionCreators/MaincategoryActionCreators";
import { getSubcategory } from "../../../Redux/ActionCreators/SubcategoryActionCreators";
import { getBrand } from "../../../Redux/ActionCreators/BrandActionCreators";

var rte;
export default function AdminUpdateProduct() {
  const { id } = useParams();
  const refdiv = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const ProductStateData = useSelector((state) => state.ProductStateData);
  const MaincategoryStateData = useSelector((state) => state.MaincategoryStateData);
  const SubcategoryStateData = useSelector((state) => state.SubcategoryStateData);
  const BrandStateData = useSelector((state) => state.BrandStateData);

  const [data, setData] = useState({
    name: "", maincategory: "", subcategory: "", brand: "",
    color: "", size: "", basePrice: "", discount: "",
    finalPrice: "", stock: true, stockQuantity: "", pic: [], active: true,
  });

  const [errors, setErrors] = useState({ name: "", color: "", size: "", basePrice: "", discount: "", stockQuantity: "", pic: "" });
  const [show, setShow] = useState(false);
  const [flag, setFlag] = useState(false);

  function getInputData(e) {
    const { name } = e.target;
    const value = e.target.files
      ? (data.pic || []).concat(Array.from(e.target.files).map((x) => "/product/" + x.name))
      : e.target.value;
    if (name !== "active") {
      setErrors((old) => ({ ...old, [name]: e.target.files ? imageValidators(e) : formValidators(e) }));
    }
    setData((old) => ({
      ...old,
      [name]: name === "active" || name === "stock" ? value === "1" : value,
    }));
  }

  function postData(e) {
    e.preventDefault();
    if (Object.values(errors).find((x) => x !== "")) { setShow(true); return; }
    const bp = parseInt(data.basePrice);
    const discount = parseInt(data.discount);
    dispatch(updateProduct({
      ...data,
      maincategory: data.maincategory || MaincategoryStateData[0]?.name,
      subcategory: data.subcategory || SubcategoryStateData[0]?.name,
      brand: data.brand || BrandStateData[0]?.name,
      basePrice: bp, discount,
      finalPrice: parseInt(bp - (bp * discount) / 100),
      stockQuantity: parseInt(data.stockQuantity),
      description: rte.getHTMLCode(),
    }));
    navigate("/admin/product");
  }

  function removeImage(index) {
    const updated = [...data.pic];
    updated.splice(index, 1);
    setData((old) => ({ ...old, pic: updated }));
    setFlag(!flag);
  }

  useEffect(() => { dispatch(getMaincategory()); }, [MaincategoryStateData.length]);
  useEffect(() => { dispatch(getSubcategory()); }, [SubcategoryStateData.length]);
  useEffect(() => { dispatch(getBrand()); }, [BrandStateData.length]);
  useEffect(() => {
    dispatch(getProduct());
    rte = new window.RichTextEditor(refdiv.current);
    if (ProductStateData.length) {
      const item = ProductStateData.find((x) => x.id === id);
      if (item) { rte.setHTMLCode(item.description || ""); setData(item); }
    }
  }, [ProductStateData.length]);

  const Field = ({ label, name, type = "text", placeholder, value }) => (
    <div style={s.field}>
      <label style={s.label}>{label}</label>
      <input
        type={type} name={name} value={value ?? ""} onChange={getInputData} placeholder={placeholder}
        style={{ ...s.input, ...(show && errors[name] ? s.inputError : {}) }}
      />
      {show && errors[name] && <span style={s.errText}>{errors[name]}</span>}
    </div>
  );

  const Select = ({ label, name, options, value }) => (
    <div style={s.field}>
      <label style={s.label}>{label}</label>
      <select name={name} onChange={getInputData} value={value} style={s.input}>
        {options}
      </select>
    </div>
  );

  return (
    <div style={s.page}>
      <div style={s.sidebar}><Sidebar /></div>
      <div style={s.main}>
        <div style={s.header}>
          <div>
            <h4 style={s.title}>Update Product</h4>
            <p style={s.subtitle}>Edit the details below and save changes</p>
          </div>
          <Link to="/admin/product" style={s.backBtn}>
            <i className="fa fa-arrow-left" style={{ marginRight: 8 }} />Back
          </Link>
        </div>

        <form onSubmit={postData}>
          {/* Basic Info */}
          <div style={s.card}>
            <p style={s.sectionTitle}>Basic Information</p>
            <Field label="Product Name *" name="name" placeholder="Product name" value={data.name} />
            <div style={s.row}>
              <Select label="Main Category *" name="maincategory" value={data.maincategory}
                options={MaincategoryStateData?.filter((x) => x.active).map((i) => <option key={i.id}>{i.name}</option>)} />
              <Select label="Sub Category *" name="subcategory" value={data.subcategory}
                options={SubcategoryStateData?.filter((x) => x.active).map((i) => <option key={i.id}>{i.name}</option>)} />
              <Select label="Brand *" name="brand" value={data.brand}
                options={BrandStateData?.filter((x) => x.active).map((i) => <option key={i.id}>{i.name}</option>)} />
            </div>
            <div style={s.row}>
              <Field label="Color *" name="color" placeholder="e.g. Red" value={data.color} />
              {data.maincategory.toLowerCase() !== "electronics" && (
                <Field label="Size *" name="size" placeholder="e.g. M, L" value={data.size} />
              )}
            </div>
          </div>

          {/* Pricing */}
          <div style={s.card}>
            <p style={s.sectionTitle}>Pricing & Stock</p>
            <div style={s.row}>
              <Field label="Base Price (₹) *" name="basePrice" type="number" placeholder="0" value={data.basePrice} />
              <Field label="Discount (%) *" name="discount" type="number" placeholder="0" value={data.discount} />
              <div style={s.field}>
                <label style={s.label}>Final Price (₹)</label>
                <input style={{ ...s.input, background: "#f8fafc", color: "#64748b" }}
                  readOnly value={data.basePrice && data.discount
                    ? Math.round(data.basePrice - (data.basePrice * data.discount) / 100) : data.finalPrice || ""} placeholder="Auto-calculated" />
              </div>
            </div>
            <div style={s.row}>
              <Field label="Stock Quantity *" name="stockQuantity" type="number" placeholder="0" value={data.stockQuantity} />
              <Select label="Stock Available *" name="stock" value={data.stock ? "1" : "0"}
                options={[<option key="1" value="1">Yes</option>, <option key="0" value="0">No</option>]} />
              <Select label="Active *" name="active" value={data.active ? "1" : "0"}
                options={[<option key="1" value="1">Yes</option>, <option key="0" value="0">No</option>]} />
            </div>
          </div>

          {/* Images */}
          <div style={s.card}>
            <p style={s.sectionTitle}>Product Images</p>
            {data.pic?.length > 0 && (
              <div style={s.imgGrid}>
                {data.pic.map((item, index) => (
                  <div key={index} style={s.imgThumbWrap}>
                    <img src={`${process.env.REACT_APP_SERVER}${item}`} style={s.imgThumb} alt="" />
                    <button type="button" style={s.removeImg} onClick={() => removeImage(index)}>
                      <i className="fa fa-times" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div style={s.field}>
              <label style={s.label}>Add More Images</label>
              <label style={s.fileLabel}>
                <i className="fa fa-cloud-upload-alt" style={{ marginRight: 8, fontSize: 18 }} />
                Click to upload more images
                <input type="file" name="pic" multiple onChange={getInputData} style={{ display: "none" }} />
              </label>
              {show && errors.pic && <span style={s.errText}>{errors.pic}</span>}
            </div>
          </div>

          {/* Description */}
          <div style={s.card}>
            <p style={s.sectionTitle}>Description</p>
            <div ref={refdiv}></div>
          </div>

          <button type="submit" style={s.submitBtn}>
            <i className="fa fa-save" style={{ marginRight: 8 }} />Save Changes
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
  card: { background: "#fff", borderRadius: 14, padding: "24px", marginBottom: 20, boxShadow: "0 1px 6px rgba(0,0,0,0.06)" },
  sectionTitle: { margin: "0 0 18px", fontWeight: 700, fontSize: 15, color: "#1e293b", borderBottom: "1px solid #f1f5f9", paddingBottom: 12 },
  row: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 },
  field: { display: "flex", flexDirection: "column", marginBottom: 16 },
  label: { fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 },
  input: {
    padding: "10px 14px", borderRadius: 8, border: "1.5px solid #e2e8f0",
    fontSize: 14, outline: "none", background: "#fff",
  },
  inputError: { border: "1.5px solid #ef4444" },
  errText: { fontSize: 12, color: "#ef4444", marginTop: 4 },
  imgGrid: { display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16 },
  imgThumbWrap: { position: "relative", width: 80, height: 80 },
  imgThumb: { width: 80, height: 80, objectFit: "cover", borderRadius: 8, border: "1.5px solid #e2e8f0" },
  removeImg: {
    position: "absolute", top: -6, right: -6, width: 20, height: 20,
    background: "#ef4444", color: "#fff", border: "none", borderRadius: "50%",
    cursor: "pointer", fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center",
  },
  fileLabel: {
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: "28px", border: "2px dashed #e2e8f0", borderRadius: 10,
    cursor: "pointer", color: "#64748b", fontSize: 14, fontWeight: 500,
    background: "#f8fafc",
  },
  submitBtn: {
    width: "100%", padding: "14px", background: "#6366f1", color: "#fff",
    border: "none", borderRadius: 10, fontWeight: 700, fontSize: 15,
    cursor: "pointer", marginBottom: 32, boxShadow: "0 2px 8px rgba(99,102,241,0.35)",
  },
};
