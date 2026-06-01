import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import HeroSection from "../Component/HeroSection";
import { getCheckout, updateCheckout } from "../Redux/ActionCreators/CheckoutActionCreators";

const STEPS = [
  { key: "pending",    label: "Order Placed",   icon: "🛒", desc: "Your order has been placed successfully." },
  { key: "processing", label: "Processing",     icon: "⚙️", desc: "Seller is preparing your order." },
  { key: "shipped",    label: "Shipped",         icon: "🚚", desc: "Your order is on the way." },
  { key: "delivered",  label: "Delivered",       icon: "✅", desc: "Order delivered successfully." },
];

function getStepIndex(status) {
  const idx = STEPS.findIndex((s) => s.key === status);
  return idx === -1 ? 0 : idx;
}

function getEstimatedDelivery(orderDate) {
  const d = new Date(orderDate);
  d.setDate(d.getDate() + 5);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function getStepDate(orderDate, stepIndex, currentIndex) {
  if (stepIndex > currentIndex) return null;
  const d = new Date(orderDate);
  d.setDate(d.getDate() + stepIndex * 1);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function OrderTracker({ order, onCancel }) {
  const current = getStepIndex(order.status || "pending");
  const isCancelled = order.status === "cancelled";

  if (isCancelled) {
    return (
      <div style={{ background: "#fff5f5", border: "1px solid #fecaca", borderRadius: 10, padding: "14px 20px", display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 24 }}>❌</span>
        <div>
          <div style={{ fontWeight: 700, color: "#dc2626", fontSize: 15 }}>Order Cancelled</div>
          <div style={{ color: "#ef4444", fontSize: 13 }}>This order has been cancelled.</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "10px 0" }}>
      {/* Estimated Delivery */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <span style={{ fontSize: 13, color: "#6b7280" }}>Estimated Delivery: </span>
          <span style={{ fontWeight: 700, color: "#16a34a", fontSize: 14 }}>{getEstimatedDelivery(order.date)}</span>
        </div>
        {current < 3 && (
          <button
            onClick={() => onCancel(order)}
            style={{ fontSize: 12, color: "#dc2626", background: "none", border: "1px solid #fca5a5", borderRadius: 6, padding: "4px 12px", cursor: "pointer" }}
          >
            Cancel Order
          </button>
        )}
      </div>

      {/* Timeline */}
      <div style={{ position: "relative" }}>
        {/* Progress line */}
        <div style={{ position: "absolute", left: 19, top: 20, bottom: 20, width: 2, background: "#e5e7eb", zIndex: 0 }} />
        <div style={{ position: "absolute", left: 19, top: 20, width: 2, background: "#2563eb", zIndex: 1, height: `${(current / (STEPS.length - 1)) * 100}%`, transition: "height 0.4s" }} />

        {STEPS.map((step, i) => {
          const done = i <= current;
          const active = i === current;
          const stepDate = getStepDate(order.date, i, current);
          return (
            <div key={step.key} style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: i < STEPS.length - 1 ? 24 : 0, position: "relative", zIndex: 2 }}>
              {/* Circle */}
              <div style={{
                width: 40, height: 40, borderRadius: "50%", flexShrink: 0,
                background: done ? (active ? "#2563eb" : "#16a34a") : "#f3f4f6",
                border: `2px solid ${done ? (active ? "#2563eb" : "#16a34a") : "#d1d5db"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, boxShadow: active ? "0 0 0 4px #dbeafe" : "none",
                transition: "all 0.3s",
              }}>
                {done ? (i < current ? "✓" : step.icon) : <span style={{ fontSize: 13, color: "#9ca3af" }}>{i + 1}</span>}
              </div>

              {/* Content */}
              <div style={{ paddingTop: 6 }}>
                <div style={{ fontWeight: active ? 700 : 600, fontSize: 14, color: done ? "#111827" : "#9ca3af" }}>
                  {step.label}
                  {active && <span style={{ marginLeft: 8, fontSize: 11, background: "#dbeafe", color: "#2563eb", padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>Current</span>}
                </div>
                <div style={{ fontSize: 12, color: done ? "#6b7280" : "#d1d5db", marginTop: 2 }}>{step.desc}</div>
                {stepDate && <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 3 }}>{stepDate}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function OrdersPage() {
  const dispatch = useDispatch();
  const CheckoutStateData = useSelector((state) => state.CheckoutStateData);
  const userId = localStorage.getItem("userid");
  const myOrders = CheckoutStateData.filter((x) => x.user === userId).slice().reverse();

  useEffect(() => { dispatch(getCheckout()); }, []);

  function handleCancel(order) {
    if (window.confirm("Are you sure you want to cancel this order?")) {
      dispatch(updateCheckout({ ...order, status: "cancelled", orderStatus: "Order is Cancelled" }));
    }
  }

  return (
    <>
      <HeroSection title="My Orders" />
      <div className="container py-5" style={{ maxWidth: 860 }}>
        {myOrders.length === 0 ? (
          <div className="text-center py-5">
            <div style={{ fontSize: 64 }}>📦</div>
            <h4 className="mt-3">No orders yet</h4>
            <Link to="/shop" className="btn btn-primary mt-3">Start Shopping</Link>
          </div>
        ) : (
          myOrders.map((order) => (
            <div key={order.id} style={{ background: "#fff", borderRadius: 14, boxShadow: "0 2px 12px rgba(0,0,0,0.08)", marginBottom: 28, overflow: "hidden" }}>

              {/* Order Header */}
              <div style={{ background: "#f8fafc", borderBottom: "1px solid #e5e7eb", padding: "14px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <span style={{ fontWeight: 700, color: "#1e293b", fontSize: 15 }}>Order #{order.id}</span>
                  <span style={{ marginLeft: 12, fontSize: 12, color: "#6b7280" }}>Placed on {new Date(order.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span style={{ fontSize: 13, color: "#6b7280" }}>
                    {order.paymentMode} · <span style={{ color: order.paymentStatus === "Paid" ? "#16a34a" : "#d97706", fontWeight: 600 }}>{order.paymentStatus}</span>
                  </span>
                  <span style={{ fontWeight: 700, fontSize: 15, color: "#2563eb" }}>₹{order.total}</span>
                </div>
              </div>

              <div style={{ padding: "20px 24px" }}>
                <div className="row g-4">

                  {/* Products */}
                  <div className="col-md-5">
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>Items Ordered</div>
                    {order.products?.map((item, i) => (
                      <div key={i} style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "center" }}>
                        <img src={`${process.env.REACT_APP_SERVER}${item.pic}`} height={56} width={56} style={{ objectFit: "cover", borderRadius: 8, border: "1px solid #e5e7eb" }} alt={item.name} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, fontSize: 13, color: "#111827" }}>{item.name}</div>
                          <div style={{ fontSize: 11, color: "#9ca3af" }}>{item.brand} · {item.color} · Size: {item.size}</div>
                          <div style={{ fontSize: 12, color: "#6b7280" }}>Qty: {item.qty} × ₹{item.price}</div>
                        </div>
                        <div style={{ fontWeight: 700, fontSize: 13, color: "#111827" }}>₹{item.total}</div>
                      </div>
                    ))}
                    <div style={{ borderTop: "1px dashed #e5e7eb", paddingTop: 10, marginTop: 4 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6b7280" }}>
                        <span>Subtotal</span><span>₹{order.subTotal}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6b7280" }}>
                        <span>Shipping</span><span>₹{order.shipping}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 14, color: "#111827", marginTop: 4 }}>
                        <span>Total</span><span>₹{order.total}</span>
                      </div>
                    </div>
                    <div style={{ marginTop: 12, padding: "10px 14px", background: "#f8fafc", borderRadius: 8, fontSize: 12, color: "#6b7280" }}>
                      <div><strong>Deliver to:</strong> {order.name}</div>
                      <div>{order.address}, {order.city}, {order.state} - {order.pincode}</div>
                      <div>📞 {order.phone}</div>
                    </div>
                  </div>

                  {/* Tracker */}
                  <div className="col-md-7" style={{ borderLeft: "1px solid #f1f5f9" }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>Order Tracking</div>
                    <OrderTracker order={order} onCancel={handleCancel} />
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
