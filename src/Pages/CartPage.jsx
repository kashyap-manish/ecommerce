import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import HeroSection from "../Component/HeroSection";
import { getCart, updateCart, deleteCart } from "../Redux/ActionCreators/CartActionCreators";

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const CartStateData = useSelector((state) => state.CartStateData);
  const userId = localStorage.getItem("userid");

  const myCart = CartStateData.filter((x) => x.user === userId);
  const subtotal = myCart.reduce((sum, x) => sum + x.total, 0);

  useEffect(() => {
    dispatch(getCart());
  }, []);

  function handleQty(item, qty) {
    if (qty < 1 || qty > item.stockQuantity) return;
    dispatch(updateCart({ ...item, qty, total: qty * item.price }));
  }

  function handleDelete(item) {
    dispatch(deleteCart(item));
  }

  return (
    <>
      <HeroSection title="Cart" />
      <div className="container py-5">
        {myCart.length === 0 ? (
          <div className="text-center py-5">
            <h4>Your cart is empty</h4>
            <Link to="/shop" className="btn btn-primary mt-3">Continue Shopping</Link>
          </div>
        ) : (
          <div className="row g-4">
            <div className="col-lg-8">
              <div className="table-responsive">
              <table className="table table-bordered align-middle">
                <thead className="table-primary">
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {myCart.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <img src={`${process.env.REACT_APP_SERVER}${item.pic}`} height={60} width={60} alt={item.name} style={{ objectFit: "cover" }} />
                          <div>
                            <div className="fw-bold">{item.name}</div>
                            <small className="text-muted">{item.brand} | {item.color} | {item.size}</small>
                          </div>
                        </div>
                      </td>
                      <td>&#8377;{item.price}</td>
                      <td>
                        <div className="btn-group">
                          <button className="btn btn-sm btn-outline-primary" onClick={() => handleQty(item, item.qty - 1)}>-</button>
                          <span className="btn btn-sm btn-light">{item.qty}</span>
                          <button className="btn btn-sm btn-outline-primary" onClick={() => handleQty(item, item.qty + 1)}>+</button>
                        </div>
                      </td>
                      <td>&#8377;{item.total}</td>
                      <td>
                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item)}>
                          <i className="fa fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="card border-primary">
                <div className="card-header bg-primary text-white"><h5 className="mb-0">Order Summary</h5></div>
                <div className="card-body">
                  <div className="d-flex justify-content-between mb-2">
                    <span>Subtotal ({myCart.length} items)</span>
                    <strong>&#8377;{subtotal}</strong>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Shipping</span>
                    <span className="text-success">Free</span>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between mb-3">
                    <strong>Total</strong>
                    <strong className="text-primary fs-5">&#8377;{subtotal}</strong>
                  </div>
                  <button className="btn btn-primary w-100" onClick={() => navigate("/checkout")}>
                    Proceed to Checkout
                  </button>
                  <Link to="/shop" className="btn btn-outline-secondary w-100 mt-2">Continue Shopping</Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
