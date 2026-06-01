import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProduct, getFakestoreProducts } from "../Redux/ActionCreators/ProductActionCreators";
import { createCart, getCart } from "../Redux/ActionCreators/CartActionCreators";
import { createWishlist, getWishlist } from "../Redux/ActionCreators/WishlistActionCreators";

export default function Product({ title, data }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const ProductStateData = useSelector((state) => state.ProductStateData);
  const CartStateData = useSelector((state) => state.CartStateData);
  const WishlistStateData = useSelector((state) => state.WishlistStateData);
  const [products, setProducts] = useState([]);
  const userId = localStorage.getItem("userid");

  useEffect(() => {
    dispatch(getProduct());
    dispatch(getCart());
    dispatch(getWishlist());
  }, []);

  useEffect(() => {
    if (data) {
      setProducts(data);
    } else if (ProductStateData.length) {
      setProducts(ProductStateData.filter((x) => x.active).slice(0, 8));
    } else {
      dispatch(getFakestoreProducts());
    }
  }, [ProductStateData.length, data]);

  function addToCart(item) {
    if (!userId) return navigate("/login");
    const inCart = CartStateData.find((x) => x.user === userId && x.product === item.id);
    if (!inCart) {
      dispatch(createCart({
        user: userId,
        product: item.id,
        name: item.name,
        brand: item.brand,
        color: item.color,
        size: item.size,
        price: item.finalPrice,
        stockQuantity: item.stockQuantity,
        pic: item.pic?.[0],
        qty: 1,
        total: item.finalPrice,
      }));
    }
    navigate("/cart");
  }

  function addToWishlist(item) {
    if (!userId) return navigate("/login");
    const inWishlist = WishlistStateData.find((x) => x.user === userId && x.product === item.id);
    if (!inWishlist) {
      dispatch(createWishlist({
        user: userId,
        product: item.id,
        name: item.name,
        brand: item.brand,
        color: item.color,
        size: item.size,
        price: item.finalPrice,
        stockQuantity: item.stockQuantity,
        pic: item.pic?.[0],
      }));
    }
    navigate("/wishlist");
  }

  return (
    <div className="container-fluid fruite py-5">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-12">
            <h1>{title || "Our Organic Products"}</h1>
          </div>
          {products.length === 0 ? (
            <div className="col-12 text-center text-muted py-4">No products found.</div>
          ) : (
            products.map((item) => (
              <div key={item.id} className="col-md-6 col-lg-4 col-xl-3">
                <div className="rounded position-relative fruite-item h-100">
                  <div className="fruite-img">
                    <img
                      src={item.isFakeStore ? item.pic?.[0] : `${process.env.REACT_APP_SERVER}${item.pic?.[0]}`}
                      className="img-fluid w-100 rounded-top"
                      style={{ height: "200px", objectFit: "cover" }}
                      alt={item.name}
                    />
                  </div>
                  <div className="text-white bg-secondary px-3 py-1 rounded position-absolute" style={{ top: "10px", left: "10px" }}>
                    {item.maincategory}
                  </div>
                  {item.discount > 0 && (
                    <div className="text-white bg-danger px-2 py-1 rounded position-absolute" style={{ top: "10px", right: "10px" }}>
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
                        <button className="btn border border-secondary rounded-start-pill px-2 text-primary" onClick={() => addToCart(item)} title="Add to Cart">
                          <i className="fa fa-shopping-cart"></i>
                        </button>
                        <button className="btn border border-secondary rounded-end-pill px-2 text-danger" onClick={() => addToWishlist(item)} title="Add to Wishlist">
                          <i className="fa fa-heart"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
