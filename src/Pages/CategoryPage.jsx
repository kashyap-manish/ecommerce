import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProduct } from "../Redux/ActionCreators/ProductActionCreators";
import { getCart, createCart } from "../Redux/ActionCreators/CartActionCreators";
import { getWishlist, createWishlist } from "../Redux/ActionCreators/WishlistActionCreators";
import { useNavigate } from "react-router-dom";
import HeroSection from "../Component/HeroSection";
import Testimonials from "../Component/Testimonials";

export default function CategoryPage() {
  const { name } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const ProductStateData = useSelector((s) => s.ProductStateData);
  const CartStateData = useSelector((s) => s.CartStateData);
  const WishlistStateData = useSelector((s) => s.WishlistStateData);

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("latest");
  const userId = localStorage.getItem("userid");

  useEffect(() => {
    dispatch(getProduct());
    dispatch(getCart());
    dispatch(getWishlist());
  }, []);

  useEffect(() => {
    if (!ProductStateData.length) return;
    let data = ProductStateData.filter(
      (x) => x.active && x.maincategory?.toLowerCase() === name?.toLowerCase()
    );
    setProducts(sort(data, sortBy));
  }, [ProductStateData.length, name]);

  function sort(data, s) {
    if (s === "high") return [...data].sort((a, b) => b.finalPrice - a.finalPrice);
    if (s === "low") return [...data].sort((a, b) => a.finalPrice - b.finalPrice);
    return data;
  }

  function handleSort(val) {
    setSortBy(val);
    setProducts((p) => sort([...p], val));
  }

  function handleSearch(e) {
    e.preventDefault();
    const q = search.toLowerCase();
    let data = ProductStateData.filter(
      (x) =>
        x.active &&
        x.maincategory?.toLowerCase() === name?.toLowerCase() &&
        (x.name?.toLowerCase().includes(q) ||
          x.brand?.toLowerCase().includes(q) ||
          x.color?.toLowerCase().includes(q))
    );
    setProducts(sort(data, sortBy));
  }

  function addToCart(item) {
    if (!userId) return navigate("/login");
    const inCart = CartStateData.find((x) => x.user === userId && x.product === item.id);
    if (!inCart) {
      dispatch(createCart({
        user: userId, product: item.id, name: item.name, brand: item.brand,
        color: item.color, size: item.size, price: item.finalPrice,
        stockQuantity: item.stockQuantity, pic: item.pic?.[0], qty: 1, total: item.finalPrice,
      }));
    }
    navigate("/cart");
  }

  function addToWishlist(item) {
    if (!userId) return navigate("/login");
    const inWishlist = WishlistStateData.find((x) => x.user === userId && x.product === item.id);
    if (!inWishlist) {
      dispatch(createWishlist({
        user: userId, product: item.id, name: item.name, brand: item.brand,
        color: item.color, size: item.size, price: item.finalPrice,
        stockQuantity: item.stockQuantity, pic: item.pic?.[0],
      }));
    }
    navigate("/wishlist");
  }

  const categoryName = name?.charAt(0).toUpperCase() + name?.slice(1);

  return (
    <>
      <HeroSection title={categoryName} />

      <div className="container py-5">

        {/* Search + Sort bar */}
        <div className="d-flex flex-column flex-sm-row gap-2 align-items-sm-center justify-content-between mb-4 p-3"
          style={{ background: "#fff", borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
          <form onSubmit={handleSearch} className="flex-grow-1" style={{ maxWidth: 480 }}>
            <div className="input-group">
              <span className="input-group-text" style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRight: "none", borderRadius: "10px 0 0 10px" }}>
                <i className="fa fa-search text-muted"></i>
              </span>
              <input type="search" className="form-control"
                style={{ border: "1.5px solid #e2e8f0", borderLeft: "none", borderRight: "none" }}
                placeholder={`Search in ${categoryName}...`}
                value={search} onChange={(e) => setSearch(e.target.value)} />
              <button type="submit" className="btn"
                style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: "0 10px 10px 0" }}>
                Search
              </button>
            </div>
          </form>
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted small text-nowrap">
              <i className="fa fa-box me-1"></i>{products.length} products
            </span>
            <select className="form-select form-select-sm"
              style={{ borderRadius: 8, border: "1.5px solid #e2e8f0", minWidth: 160 }}
              value={sortBy} onChange={(e) => handleSort(e.target.value)}>
              <option value="latest">Latest</option>
              <option value="high">Price: High to Low</option>
              <option value="low">Price: Low to High</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="text-center py-5">
            <i className="fa fa-box-open fa-3x text-muted mb-3"></i>
            <h5 className="text-muted">No products found in {categoryName}</h5>
            <Link to="/shop" className="btn btn-primary mt-3 rounded-pill px-4">Browse All Products</Link>
          </div>
        ) : (
          <div className="row g-4">
            {products.map((item) => (
              <div key={item.id} className="col-md-6 col-lg-4 col-xl-3">
                <div className="rounded position-relative fruite-item h-100">
                  <div className="fruite-img">
                    <img src={`${process.env.REACT_APP_SERVER}${item.pic?.[0]}`}
                      className="img-fluid w-100 rounded-top"
                      style={{ height: 200, objectFit: "cover" }} alt={item.name} />
                  </div>
                  <div className="text-white bg-secondary px-3 py-1 rounded position-absolute" style={{ top: 10, left: 10 }}>
                    {item.subcategory}
                  </div>
                  {item.discount > 0 && (
                    <div className="text-white bg-danger px-2 py-1 rounded position-absolute" style={{ top: 10, right: 10 }}>
                      {item.discount}% Off
                    </div>
                  )}
                  <div className="p-4 border border-secondary border-top-0 rounded-bottom">
                    <h5>
                      <Link to={`/product/${item.id}`} className="text-dark text-decoration-none">{item.name}</Link>
                    </h5>
                    <p className="small text-muted">{item.brand} | {item.color}</p>
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                      <div>
                        {item.basePrice !== item.finalPrice && (
                          <del className="text-danger small me-1">&#8377;{item.basePrice}</del>
                        )}
                        <span className="text-dark fs-6 fw-bold">&#8377;{item.finalPrice}</span>
                      </div>
                      <div className="btn-group btn-group-sm">
                        <button className="btn border border-secondary rounded-start-pill px-2 text-primary"
                          onClick={() => addToCart(item)} title="Add to Cart">
                          <i className="fa fa-shopping-cart"></i>
                        </button>
                        <button className="btn border border-secondary rounded-end-pill px-2 text-danger"
                          onClick={() => addToWishlist(item)} title="Add to Wishlist">
                          <i className="fa fa-heart"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Testimonials />
    </>
  );
}
