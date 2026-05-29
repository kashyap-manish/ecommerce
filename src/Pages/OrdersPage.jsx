import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import HeroSection from "../Component/HeroSection";
import { getCheckout } from "../Redux/ActionCreators/CheckoutActionCreators";

export default function OrdersPage() {
  const dispatch = useDispatch();
  const CheckoutStateData = useSelector((state) => state.CheckoutStateData);
  const userId = localStorage.getItem("userid");
  const myOrders = CheckoutStateData.filter((x) => x.user === userId);

  useEffect(() => {
    dispatch(getCheckout());
  }, []);

  return (
    <>
      <HeroSection title="My Orders" />
      <div className="container py-5">
        {myOrders.length === 0 ? (
          <div className="text-center py-5">
            <h4>No orders yet</h4>
            <Link to="/shop" className="btn btn-primary mt-3">Start Shopping</Link>
          </div>
        ) : (
          myOrders.map((order) => (
            <div key={order.id} className="card mb-4 border-primary">
              <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                <span>Order #{order.id}</span>
                <span>{new Date(order.date).toLocaleDateString()}</span>
                <span className="badge bg-warning text-dark">{order.orderStatus}</span>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-8">
                    {order.products?.map((item, i) => (
                      <div key={i} className="d-flex align-items-center gap-2 mb-2">
                        <img src={`${process.env.REACT_APP_SERVER}${item.pic}`} height={50} width={50} style={{ objectFit: "cover" }} alt={item.name} />
                        <div>
                          <div className="fw-bold small">{item.name}</div>
                          <div className="text-muted small">{item.brand} | {item.color} | Size: {item.size}</div>
                          <div className="text-muted small">Qty: {item.qty} × &#8377;{item.price}</div>
                        </div>
                        <span className="ms-auto">&#8377;{item.total}</span>
                      </div>
                    ))}
                  </div>
                  <div className="col-md-4 border-start">
                    <p className="mb-1"><strong>Name:</strong> {order.name}</p>
                    <p className="mb-1"><strong>Phone:</strong> {order.phone}</p>
                    <p className="mb-1"><strong>Address:</strong> {order.address}, {order.city}, {order.state} - {order.pincode}</p>
                    <p className="mb-1"><strong>Payment:</strong> {order.paymentMode} — <span className={order.paymentStatus === "Paid" ? "text-success" : "text-warning"}>{order.paymentStatus}</span></p>
                    <p className="mb-1">Subtotal: &#8377;{order.subTotal} + Shipping: &#8377;{order.shipping}</p>
                    <p className="mb-0 text-primary fw-bold fs-5">Total: &#8377;{order.total}</p>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
