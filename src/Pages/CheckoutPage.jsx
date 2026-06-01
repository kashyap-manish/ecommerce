import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import HeroSection from "../Component/HeroSection";
import { getCart } from "../Redux/ActionCreators/CartActionCreators";
import { createCheckout } from "../Redux/ActionCreators/CheckoutActionCreators";

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const CartStateData = useSelector((state) => state.CartStateData);
  const userId = localStorage.getItem("userid");
  const myCart = CartStateData.filter((x) => x.user === userId);
  const subTotal = myCart.reduce((sum, x) => sum + x.total, 0);
  const shipping = subTotal > 0 ? 150 : 0;
  const total = subTotal + shipping;

  const [form, setForm] = useState({
    name: localStorage.getItem("username") || "",
    email: localStorage.getItem("useremail") || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMode: "COD",
  });

  useEffect(() => {
    dispatch(getCart());
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (myCart.length === 0) return alert("Your cart is empty!");
    const order = {
      user: userId,
      products: myCart,
      subTotal,
      shipping,
      total,
      orderStatus: "Order is Placed",
      status: "pending",
      paymentMode: form.paymentMode,
      paymentStatus: "Pending",
      date: new Date().toISOString(),
      name: form.name,
      email: form.email,
      phone: form.phone,
      address: form.address,
      city: form.city,
      state: form.state,
      pincode: form.pincode,
    };
    dispatch(createCheckout(order));
    alert("Order placed successfully!");
    navigate("/orders");
  }

  return (
    <>
      <HeroSection title="Checkout" />
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-7">
            <h5 className="bg-primary text-white p-2">Shipping Details</h5>
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <input required name="name" value={form.name} onChange={handleChange} className="form-control" placeholder="Full Name" />
                </div>
                <div className="col-md-6">
                  <input required name="email" type="email" value={form.email} onChange={handleChange} className="form-control" placeholder="Email" />
                </div>
                <div className="col-md-6">
                  <input required name="phone" value={form.phone} onChange={handleChange} className="form-control" placeholder="Phone Number" />
                </div>
                <div className="col-md-6">
                  <input required name="pincode" value={form.pincode} onChange={handleChange} className="form-control" placeholder="Pincode" />
                </div>
                <div className="col-12">
                  <textarea required name="address" value={form.address} onChange={handleChange} className="form-control" rows={3} placeholder="Full Address" />
                </div>
                <div className="col-md-6">
                  <input required name="city" value={form.city} onChange={handleChange} className="form-control" placeholder="City" />
                </div>
                <div className="col-md-6">
                  <input required name="state" value={form.state} onChange={handleChange} className="form-control" placeholder="State" />
                </div>
                <div className="col-12">
                  <label className="form-label fw-bold">Payment Method</label>
                  <div className="d-flex gap-3">
                    {["COD", "Online"].map((m) => (
                      <div key={m} className="form-check">
                        <input className="form-check-input" type="radio" name="paymentMode" value={m} checked={form.paymentMode === m} onChange={handleChange} />
                        <label className="form-check-label">{m === "COD" ? "Cash on Delivery" : "Online Payment"}</label>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="col-12">
                  <button type="submit" className="btn btn-primary w-100">Place Order</button>
                </div>
              </div>
            </form>
          </div>
          <div className="col-lg-5">
            <h5 className="bg-primary text-white p-2">Order Summary</h5>
            {myCart.map((item) => (
              <div key={item.id} className="d-flex justify-content-between align-items-center border-bottom py-2">
                <div className="d-flex align-items-center gap-2">
                  <img src={`${process.env.REACT_APP_SERVER}${item.pic}`} height={50} width={50} style={{ objectFit: "cover" }} alt={item.name} />
                  <div>
                    <div className="small fw-bold">{item.name}</div>
                    <div className="small text-muted">Qty: {item.qty}</div>
                  </div>
                </div>
                <span>&#8377;{item.total}</span>
              </div>
            ))}
            <div className="d-flex justify-content-between mt-3">
              <span>Subtotal</span><span>&#8377;{subTotal}</span>
            </div>
            <div className="d-flex justify-content-between">
              <span>Shipping</span><span>&#8377;{shipping}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold fs-5">
              <span>Total</span>
              <span className="text-primary">&#8377;{total}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
