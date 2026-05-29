import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const navigate = useNavigate();
  const CartStateData = useSelector((state) => state.CartStateData);
  const WishlistStateData = useSelector((state) => state.WishlistStateData);
  const userId = localStorage.getItem("userid");
  const username = localStorage.getItem("username");

  const cartCount = CartStateData.filter((x) => x.user === userId).length;
  const wishlistCount = WishlistStateData.filter((x) => x.user === userId).length;

  function handleLogout() {
    localStorage.clear();
    navigate("/login");
    window.location.reload();
  }

  return (
    <>
      <div className="container-fluid fixed-top">
        {/* <div className="container topbar bg-primary d-none d-lg-block">
          <div className="d-flex justify-content-between">
            <div className="top-info ps-2">
              <small className="me-3"><i className="fa fa-envelope me-2 text-secondary"></i><Link to="mailto:info@trendytraverse.com" className="text-white">info@trendytraverse.com</Link></small>
              <small className="me-3"><i className="fa fa-phone me-2 text-secondary"></i><Link to="tel:+911234567890" className="text-white">+91-1234567890</Link></small>
            </div>
            <div className="top-link pe-2">
              <a href="#" className="text-white"><small className="text-white mx-2">Privacy Policy</small></a>
              <a href="#" className="text-white"><small className="text-white mx-2">Terms of Use</small></a>
            </div>
          </div>
        </div> */}
        <div className="container px-0">
          <nav className="navbar navbar-light bg-white navbar-expand-xl">
            <a href="/" className="navbar-brand"><h1 className="text-primary fs-3 fs-md-2 mb-0">TrendyTraverse</h1></a>
            <button className="navbar-toggler py-2 px-3" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
              <span className="fa fa-bars text-primary"></span>
            </button>
            <div className="collapse navbar-collapse bg-white" id="navbarCollapse">
              <div className="navbar-nav ms-auto align-items-center">
                <NavLink to="/" className="nav-item nav-link">Home</NavLink>
                <NavLink to="/about" className="nav-item nav-link">About</NavLink>
                <NavLink to="/features" className="nav-item nav-link">Features</NavLink>
                <NavLink to="/shop" className="nav-item nav-link">Shop</NavLink>
                <NavLink to="/testimonials" className="nav-item nav-link">Testimonials</NavLink>
                <NavLink to="/contactus" className="nav-item nav-link">Contact Us</NavLink>

                <NavLink to="/wishlist" className="nav-item nav-link position-relative me-2">
                  <i className="fa fa-heart text-danger fs-5"></i>
                  {wishlistCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: "10px" }}>
                      {wishlistCount}
                    </span>
                  )}
                </NavLink>

                <NavLink to="/cart" className="nav-item nav-link position-relative me-2">
                  <i className="fa fa-shopping-cart text-primary fs-5"></i>
                  {cartCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary" style={{ fontSize: "10px" }}>
                      {cartCount}
                    </span>
                  )}
                </NavLink>

                {userId ? (
                  <div className="nav-item dropdown">
                    <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">
                      <i className="fa fa-user me-1"></i>{username}
                    </a>
                    <div className="dropdown-menu dropdown-menu-end">
                      <Link to="/orders" className="dropdown-item"><i className="fa fa-list me-2"></i>My Orders</Link>
                      <Link to="/wishlist" className="dropdown-item"><i className="fa fa-heart me-2"></i>Wishlist</Link>
                      <Link to="/admin" className="dropdown-item"><i className="fa fa-cog me-2"></i>Admin Panel</Link>
                      <div className="dropdown-divider"></div>
                      <button className="dropdown-item text-danger" onClick={handleLogout}><i className="fa fa-sign-out me-2"></i>Logout</button>
                    </div>
                  </div>
                ) : (
                  <Link to="/login" className="btn btn-primary btn-color ms-2">Login</Link>
                )}
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
