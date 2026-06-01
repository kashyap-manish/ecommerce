import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import HeroSection from "../Component/HeroSection";
import { loginUser } from "../Redux/ActionCreators/UserActionCreators";
import { LOGIN_USER_RED, LOGIN_USER_FAIL } from "../Redux/Constant";

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loggedInUser, loginError } = useSelector(s => s.UserStateData);

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    dispatch(loginUser(form));
  }

  useEffect(() => {
    if (loggedInUser) {
      setLoading(false);
      navigate("/");
    }
    if (loginError) {
      setLoading(false);
    }
  }, [loggedInUser, loginError, navigate]);

  return (
    <>
      <HeroSection title="Login" />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card border-primary shadow">
              <div className="card-header bg-primary text-white text-center"><h5 className="mb-0">Login</h5></div>
              <div className="card-body p-4">
                {loginError && <div className="alert alert-danger">{loginError}</div>}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input required type="email" name="email" value={form.email} onChange={handleChange} className="form-control" placeholder="Enter email" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input required type="password" name="password" value={form.password} onChange={handleChange} className="form-control" placeholder="Enter password" />
                  </div>
                  <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                    {loading ? <span className="spinner-border spinner-border-sm me-2" /> : null}Login
                  </button>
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
