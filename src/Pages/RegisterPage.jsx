import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import HeroSection from "../Component/HeroSection";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const check = await fetch(`${process.env.REACT_APP_SERVER}/users?email=${form.email}`);
      const existing = await check.json();
      if (existing.length > 0) {
        setError("Email already registered.");
        return;
      }
      const res = await fetch(`${process.env.REACT_APP_SERVER}/users`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, role: "user" }),
      });
      const data = await res.json();
      localStorage.setItem("userid", data.id);
      localStorage.setItem("username", data.name);
      localStorage.setItem("useremail", data.email);
      localStorage.setItem("userrole", "user");
      navigate("/");
      window.location.reload();
    } catch {
      setError("Server error. Please try again.");
    }
  }

  return (
    <>
      <HeroSection title="Register" />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card border-primary shadow">
              <div className="card-header bg-primary text-white text-center"><h5 className="mb-0">Create Account</h5></div>
              <div className="card-body p-4">
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input required name="name" value={form.name} onChange={handleChange} className="form-control" placeholder="Full name" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input required type="email" name="email" value={form.email} onChange={handleChange} className="form-control" placeholder="Email" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Phone</label>
                    <input required name="phone" value={form.phone} onChange={handleChange} className="form-control" placeholder="Phone number" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input required type="password" name="password" value={form.password} onChange={handleChange} className="form-control" placeholder="Password" />
                  </div>
                  <button type="submit" className="btn btn-primary w-100">Register</button>
                </form>
                <p className="text-center mt-3 mb-0">
                  Already have an account? <Link to="/login">Login</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
