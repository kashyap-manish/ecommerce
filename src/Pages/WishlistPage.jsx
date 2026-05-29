import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import HeroSection from "../Component/HeroSection";
import { getWishlist, deleteWishlist } from "../Redux/ActionCreators/WishlistActionCreators";
import { createCart, getCart } from "../Redux/ActionCreators/CartActionCreators";

export default function WishlistPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const WishlistStateData = useSelector((state) => state.WishlistStateData);
  const CartStateData = useSelector((state) => state.CartStateData);
  const userId = localStorage.getItem("userid");

  const myWishlist = WishlistStateData.filter((x) => x.user === userId);

  useEffect(() => {
    dispatch(getWishlist());
    dispatch(getCart());
  }, []);

  function moveToCart(item) {
    const inCart = CartStateData.find((x) => x.user === userId && x.product === item.product);
    if (!inCart) {
      dispatch(createCart({ ...item, qty: 1, total: item.price }));
    }
    dispatch(deleteWishlist(item));
    navigate("/cart");
  }

  return (
    <>
      <HeroSection title="Wishlist" />
      <div className="container py-5">
        {myWishlist.length === 0 ? (
          <div className="text-center py-5">
            <h4>Your wishlist is empty</h4>
            <Link to="/shop" className="btn btn-primary mt-3">Browse Products</Link>
          </div>
        ) : (
          <div className="row g-4">
            {myWishlist.map((item) => (
              <div key={item.id} className="col-md-6 col-lg-4 col-xl-3">
                <div className="card h-100 border-secondary">
                  <img src={`${process.env.REACT_APP_SERVER}${item.pic}`} className="card-img-top" height={200} style={{ objectFit: "cover" }} alt={item.name} />
                  <div className="card-body">
                    <h6 className="card-title">{item.name}</h6>
                    <p className="text-muted small">{item.brand} | {item.color} | {item.size}</p>
                    <p className="fw-bold text-primary">&#8377;{item.price}</p>
                  </div>
                  <div className="card-footer d-flex gap-2">
                    <button className="btn btn-primary btn-sm flex-fill" onClick={() => moveToCart(item)}>
                      <i className="fa fa-shopping-cart me-1"></i> Move to Cart
                    </button>
                    <button className="btn btn-outline-danger btn-sm" onClick={() => dispatch(deleteWishlist(item))}>
                      <i className="fa fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
