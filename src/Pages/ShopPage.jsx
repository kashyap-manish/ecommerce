import React, { useEffect, useState } from "react";
import HeroSection from "../Component/HeroSection";
import Testimonials from "../Component/Testimonials";
import Product from "../Component/Product";

import { getBrand } from "../Redux/ActionCreators/BrandActionCreators";
import { getMaincategory } from "../Redux/ActionCreators/MaincategoryActionCreators";
import { getSubcategory } from "../Redux/ActionCreators/SubcategoryActionCreators";
import { getProduct } from "../Redux/ActionCreators/ProductActionCreators";

import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";

export default function ShopPage() {
  const [maincategory, setMaincategory] = useState([]);
  const [subcategory, setSubcategory] = useState([]);
  const [brand, setBrand] = useState([]);
  const [product, setProduct] = useState([]);

  const [mc, setMc] = useState("All");
  const [sc, setSc] = useState("All");
  const [br, setBr] = useState("All");

  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10000);
  const [sortBy, setSortBy] = useState("latest");

  const BrandStateData = useSelector((state) => state.BrandStateData);
  const MaincategoryStateData = useSelector((state) => state.MaincategoryStateData);
  const SubcategoryStateData = useSelector((state) => state.SubcategoryStateData);
  const ProductStateData = useSelector((state) => state.ProductStateData);

  const dispatch = useDispatch();
  const searchQuery = useLocation().search;

  function sortProducts(data, sort) {
    if (sort === "high") return [...data].sort((a, b) => b.finalPrice - a.finalPrice);
    if (sort === "low") return [...data].sort((a, b) => a.finalPrice - b.finalPrice);
    return data;
  }

  function applyFilter(mcVal, scVal, brVal, minVal = -1, maxVal = -1, sort = sortBy) {
    let data = ProductStateData.filter((x) => x && x.active);
    if (mcVal !== "All") data = data.filter((x) => x.maincategory === mcVal);
    if (scVal !== "All") data = data.filter((x) => x.subcategory === scVal);
    if (brVal !== "All") data = data.filter((x) => x.brand === brVal);
    if (minVal !== -1 && maxVal !== -1)
      data = data.filter((x) => x.finalPrice >= minVal && x.finalPrice <= maxVal);
    setProduct(sortProducts(data, sort));
  }

  function setFilter(mcVal, scVal, brVal) {
    setMc(mcVal); setSc(scVal); setBr(brVal);
    setSearch("");
    applyFilter(mcVal, scVal, brVal);
  }

  function postSearch(e) {
    e.preventDefault();
    const data = ProductStateData.filter(
      (x) =>
        x &&
        (x.name?.toLowerCase().includes(search) ||
        x.maincategory?.toLowerCase() === search ||
        x.subcategory?.toLowerCase() === search ||
        x.brand?.toLowerCase() === search ||
        x.color?.toLowerCase() === search ||
        x.description?.toLowerCase().includes(search))
    );
    setProduct(sortProducts(data, sortBy));
  }

  function postPriceFilter(e) {
    e.preventDefault();
    if (search === "") applyFilter(mc, sc, br, min, max);
    else {
      const data = ProductStateData.filter(
        (x) =>
          x &&
          (x.name?.toLowerCase().includes(search) ||
          x.maincategory?.toLowerCase() === search ||
          x.subcategory?.toLowerCase() === search ||
          x.brand?.toLowerCase() === search ||
          x.color?.toLowerCase() === search ||
          x.description?.toLowerCase().includes(search))
      );
      setProduct(sortProducts(data.filter((x) => x.finalPrice >= min && x.finalPrice <= max), sortBy));
    }
  }

  function handleSort(val) {
    setSortBy(val);
    setProduct((prev) => sortProducts([...prev], val));
  }

  function clearFilters() {
    setMc("All"); setSc("All"); setBr("All");
    setMin(0); setMax(10000); setSearch("");
    const data = ProductStateData.filter((x) => x && x.active);
    setProduct(sortProducts(data, sortBy));
  }

  useEffect(() => {
    dispatch(getMaincategory());
    if (MaincategoryStateData) setMaincategory(MaincategoryStateData.filter((x) => x.active));
  }, [MaincategoryStateData.length]);

  useEffect(() => {
    dispatch(getSubcategory());
    if (SubcategoryStateData) setSubcategory(SubcategoryStateData.filter((x) => x.active));
  }, [SubcategoryStateData.length]);

  useEffect(() => {
    dispatch(getBrand());
    if (BrandStateData) setBrand(BrandStateData.filter((x) => x.active));
  }, [BrandStateData.length]);

  useEffect(() => {
    dispatch(getProduct());
  }, []);

  useEffect(() => {
    if (!ProductStateData.length) return;
    const query = new URLSearchParams(searchQuery);
    const mcVal = query.get("mc") ?? "All";
    const scVal = query.get("sc") ?? "All";
    const brVal = query.get("br") ?? "All";
    setMc(mcVal); setSc(scVal); setBr(brVal);
    setSearch("");
    let data = ProductStateData.filter((x) => x && x.active);
    if (mcVal !== "All") data = data.filter((x) => x.maincategory === mcVal);
    if (scVal !== "All") data = data.filter((x) => x.subcategory === scVal);
    if (brVal !== "All") data = data.filter((x) => x.brand === brVal);
    setProduct(sortProducts(data, sortBy));
  }, [ProductStateData.length, searchQuery]);

  const isFiltered = mc !== "All" || sc !== "All" || br !== "All";

  return (
    <>
      <HeroSection title="Shop" />

      <div className="container-fluid px-3 px-md-4 my-4">
        {/* Mobile filter toggle */}
        <div className="d-md-none mb-3">
          <button
            className="btn w-100 d-flex align-items-center justify-content-between"
            style={{ background: "#2c3e50", color: "#fff", borderRadius: "10px", padding: "12px 18px" }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <span><i className="fa fa-sliders-h me-2"></i>Filters & Categories</span>
            <i className={`fa fa-chevron-${sidebarOpen ? "up" : "down"}`}></i>
          </button>
        </div>

        <div className="row g-4">
          {/* ── Sidebar ── */}
          <div className={`col-md-3 col-lg-2 ${sidebarOpen ? "" : "d-none"} d-md-block`}>
            <div style={{ position: "sticky", top: "80px" }}>

              {/* Clear filters */}
              {isFiltered && (
                <button
                  className="btn btn-sm w-100 mb-3"
                  style={{ background: "#fee2e2", color: "#dc2626", border: "none", borderRadius: "8px" }}
                  onClick={clearFilters}
                >
                  <i className="fa fa-times me-1"></i> Clear All Filters
                </button>
              )}

              {/* Main Category */}
              <FilterSection title="Category" icon="fa-th-large">
                <FilterItem
                  label="All"
                  active={mc === "All"}
                  to={`/shop?mc=All&sc=${sc}&br=${br}`}
                />
                {maincategory.map((item) => (
                  <FilterItem
                    key={item.id}
                    label={item.name}
                    active={mc === item.name}
                    to={`/shop?mc=${item.name}&sc=${sc}&br=${br}`}
                  />
                ))}
              </FilterSection>

              {/* Sub Category */}
              <FilterSection title="Sub Category" icon="fa-list">
                <FilterItem
                  label="All"
                  active={sc === "All"}
                  to={`/shop?mc=${mc}&sc=All&br=${br}`}
                />
                {subcategory.map((item) => (
                  <FilterItem
                    key={item.id}
                    label={item.name}
                    active={sc === item.name}
                    to={`/shop?mc=${mc}&sc=${item.name}&br=${br}`}
                  />
                ))}
              </FilterSection>

              {/* Brand */}
              <FilterSection title="Brand" icon="fa-tag">
                <FilterItem
                  label="All"
                  active={br === "All"}
                  to={`/shop?mc=${mc}&sc=${sc}&br=All`}
                />
                {brand.map((item) => (
                  <FilterItem
                    key={item.id}
                    label={item.name}
                    active={br === item.name}
                    to={`/shop?mc=${mc}&sc=${sc}&br=${item.name}`}
                  />
                ))}
              </FilterSection>

              {/* Price Range */}
              <div className="mb-3" style={{ background: "#fff", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
                <p className="fw-semibold mb-3" style={{ color: "#2c3e50", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  <i className="fa fa-dollar-sign me-2" style={{ color: "#6366f1" }}></i>Price Range
                </p>
                <form onSubmit={postPriceFilter}>
                  <div className="d-flex gap-2 mb-2">
                    <div className="flex-fill">
                      <label className="form-label small text-muted mb-1">Min</label>
                      <input
                        type="number"
                        className="form-control form-control-sm"
                        style={{ borderRadius: "8px", border: "1.5px solid #e2e8f0" }}
                        value={min}
                        onChange={(e) => setMin(e.target.value)}
                        placeholder="0"
                      />
                    </div>
                    <div className="flex-fill">
                      <label className="form-label small text-muted mb-1">Max</label>
                      <input
                        type="number"
                        className="form-control form-control-sm"
                        style={{ borderRadius: "8px", border: "1.5px solid #e2e8f0" }}
                        value={max}
                        onChange={(e) => setMax(e.target.value)}
                        placeholder="10000"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-sm w-100"
                    style={{ background: "#6366f1", color: "#fff", borderRadius: "8px", border: "none" }}
                  >
                    Apply
                  </button>
                </form>
              </div>

            </div>
          </div>

          {/* ── Products Area ── */}
          <div className="col-md-9 col-lg-10">

            {/* Search + Sort bar */}
            <div
              className="d-flex flex-column flex-sm-row gap-2 align-items-sm-center justify-content-between mb-4 p-3"
              style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}
            >
              <form onSubmit={postSearch} className="flex-grow-1" style={{ maxWidth: "480px" }}>
                <div className="input-group">
                  <span className="input-group-text" style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRight: "none", borderRadius: "10px 0 0 10px" }}>
                    <i className="fa fa-search text-muted"></i>
                  </span>
                  <input
                    type="search"
                    className="form-control"
                    style={{ border: "1.5px solid #e2e8f0", borderLeft: "none", borderRight: "none" }}
                    placeholder="Search products, brands, categories..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value.toLowerCase())}
                  />
                  <button
                    type="submit"
                    className="btn"
                    style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: "0 10px 10px 0" }}
                  >
                    Search
                  </button>
                </div>
              </form>

              <div className="d-flex align-items-center gap-2">
                <span className="text-muted small text-nowrap">
                  <i className="fa fa-box me-1"></i>{product.length} products
                </span>
                <select
                  className="form-select form-select-sm"
                  style={{ borderRadius: "8px", border: "1.5px solid #e2e8f0", minWidth: "160px" }}
                  value={sortBy}
                  onChange={(e) => handleSort(e.target.value)}
                >
                  <option value="latest">Latest</option>
                  <option value="high">Price: High to Low</option>
                  <option value="low">Price: Low to High</option>
                </select>
              </div>
            </div>

            {/* Active filter chips */}
            {isFiltered && (
              <div className="d-flex flex-wrap gap-2 mb-3">
                {mc !== "All" && <FilterChip label={`Category: ${mc}`} onRemove={() => setFilter("All", sc, br)} />}
                {sc !== "All" && <FilterChip label={`Sub: ${sc}`} onRemove={() => setFilter(mc, "All", br)} />}
                {br !== "All" && <FilterChip label={`Brand: ${br}`} onRemove={() => setFilter(mc, sc, "All")} />}
              </div>
            )}

            <Product data={product} />
          </div>
        </div>
      </div>

      <Testimonials />
    </>
  );
}

function FilterSection({ title, icon, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="mb-3" style={{ background: "#fff", borderRadius: "12px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
      <button
        className="btn w-100 d-flex align-items-center justify-content-between px-3 py-2"
        style={{ background: "none", border: "none", borderBottom: open ? "1px solid #f1f5f9" : "none" }}
        onClick={() => setOpen(!open)}
      >
        <span className="fw-semibold" style={{ color: "#2c3e50", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
          <i className={`fa ${icon} me-2`} style={{ color: "#6366f1" }}></i>{title}
        </span>
        <i className={`fa fa-chevron-${open ? "up" : "down"} text-muted`} style={{ fontSize: "0.75rem" }}></i>
      </button>
      {open && <div className="py-1">{children}</div>}
    </div>
  );
}

function FilterItem({ label, active, to }) {
  return (
    <Link
      to={to}
      className="d-flex align-items-center px-3 py-2 text-decoration-none"
      style={{
        color: active ? "#6366f1" : "#4a5568",
        background: active ? "#eef2ff" : "transparent",
        fontWeight: active ? 600 : 400,
        fontSize: "0.875rem",
        transition: "background 0.15s",
      }}
    >
      {active && <i className="fa fa-check-circle me-2" style={{ fontSize: "0.75rem", color: "#6366f1" }}></i>}
      {!active && <i className="fa fa-circle me-2" style={{ fontSize: "0.75rem", color: "#cbd5e0" }}></i>}
      {label}
    </Link>
  );
}

function FilterChip({ label, onRemove }) {
  return (
    <span
      className="d-inline-flex align-items-center gap-1 px-3 py-1"
      style={{ background: "#eef2ff", color: "#6366f1", borderRadius: "50px", fontSize: "0.8rem", fontWeight: 500 }}
    >
      {label}
      <button
        onClick={onRemove}
        style={{ background: "none", border: "none", color: "#6366f1", padding: 0, lineHeight: 1, cursor: "pointer" }}
      >
        <i className="fa fa-times"></i>
      </button>
    </span>
  );
}
