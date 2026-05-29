import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import HeroSection from "../Component/HeroSection";

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${process.env.REACT_APP_SERVER}/users?email=${form.email}&password=${form.password}`);
      const data = await res.json();
      if (data.length > 0) {
        localStorage.setItem("userid", data[0].id);
        localStorage.setItem("username", data[0].name);
        localStorage.setItem("useremail", data[0].email);
        localStorage.setItem("userrole", data[0].role || "user");
        navigate("/");
        window.location.reload();
      } else {
        setError("Invalid email or password.");
      }
    } catch {
      setError("Server error. Please try again.");
    }
  }

  return (
    <>
      <HeroSection title="Login" />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card border-primary shadow">
              <div className="card-header bg-primary text-white text-center"><h5 className="mb-0">Login</h5></div>
              <div className="card-body p-4">
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input required type="email" name="email" value={form.email} onChange={handleChange} className="form-control" placeholder="Enter email" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input required type="password" name="password" value={form.password} onChange={handleChange} className="form-control" placeholder="Enter password" />
                  </div>
                  <button type="submit" className="btn btn-primary w-100">Login</button>
                </form>
                <p className="text-center mt-3 mb-0">
                  Don't have an account? <Link to="/register">Register</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
