import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Navbar from './Component/Navbar'
import Footer from './Component/Footer'
import AboutUsPage from './Pages/AboutUsPage'
import FeaturePage from './Pages/FeaturePage'
import ShopPage from './Pages/ShopPage'
import TestimonialPage from './Pages/TestimonialPage'
import ContactUsPage from './Pages/ContactUsPage'
import ErrorPage from './Pages/ErrorPage'
import SingleProductPage from './Pages/SingleProductPage'
import CartPage from './Pages/CartPage'
import WishlistPage from './Pages/WishlistPage'
import CheckoutPage from './Pages/CheckoutPage'
import OrdersPage from './Pages/OrdersPage'
import LoginPage from './Pages/LoginPage'
import RegisterPage from './Pages/RegisterPage'

import AdminHome from './Component/Admin/Home/AdminHome'
import AdminMainCategory from './Component/Admin/MainCategory/AdminMainCategory'
import AdminCreateMainCategory from './Component/Admin/MainCategory/AdminCreateMainCategory'
import AdminUpdateMainCategory from './Component/Admin/MainCategory/AdminUpdateMainCategory'
import AdminSubCategory from './Component/Admin/SubCategory/AdminSubCategory'
import AdminCreateSubCategory from './Component/Admin/SubCategory/AdminCreateSubCategory'
import AdminUpdateSubCategory from './Component/Admin/SubCategory/AdminUpdateSubCategory'
import AdminBrand from './Component/Admin/Brand/AdminBrand'
import AdminCreateBrand from './Component/Admin/Brand/AdminCreateBrand'
import AdminUpdateBrand from './Component/Admin/Brand/AdminUpdateBrand'
import AdminTestimonial from './Component/Admin/Testimonial/AdminTestimonial'
import AdminCreateTestimonial from './Component/Admin/Testimonial/AdminCreateTestimonial'
import AdminUpdateTestimonial from './Component/Admin/Testimonial/AdminUpdateTestimonial'
import AdminProduct from './Component/Admin/Product/AdminProduct'
import AdminCreateProduct from './Component/Admin/Product/AdminCreateProduct'
import AdminUpdateProduct from './Component/Admin/Product/AdminUpdateProduct'
import AdminTrendyTreverse from './Component/Admin/TrendyTreverse/AdminTrendyTreverse'
import AdminUsers from './Component/Admin/Users/AdminUsers'
import AdminCheckouts from './Component/Admin/Checkouts/AdminCheckouts'
import AdminContactUs from './Component/Admin/ContactUs/AdminContactUs'
import UpdateProfile from "./Pages/UpdateProfile"
import TermsAndConditions from './Pages/TermsAndConditions'
import PrivacyPolicy from './Pages/PrivacyPolicy'
import CategoryPage from './Pages/CategoryPage'
import { useLocation } from 'react-router-dom'

function Layout() {
  const { pathname } = useLocation()
  const isAdmin = pathname.startsWith('/admin')
  return (
    <>
      {!isAdmin && <Navbar />}
      <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/features" element={<FeaturePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/testimonials" element={<TestimonialPage />} />
          <Route path="/contactus" element={<ContactUsPage />} />
          <Route path='/terms' element={<TermsAndConditions/>}/>
          <Route path='/policy' element={<PrivacyPolicy/>}/>
          <Route path="/product/:id" element={<SingleProductPage />} />
          <Route path="/category/:name" element={<CategoryPage />} />

          {/* Ecommerce Routes */}
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/update-profile" element={<UpdateProfile />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminHome />} />
          <Route path="/admin/maincategory" element={<AdminMainCategory />} />
          <Route path="/admin/maincategory/create" element={<AdminCreateMainCategory />} />
          <Route path="/admin/maincategory/update/:id" element={<AdminUpdateMainCategory />} />
          <Route path="/admin/subcategory" element={<AdminSubCategory />} />
          <Route path="/admin/subcategory/create" element={<AdminCreateSubCategory />} />
          <Route path="/admin/subcategory/update/:id" element={<AdminUpdateSubCategory />} />
          <Route path="/admin/brand" element={<AdminBrand />} />
          <Route path="/admin/brand/create" element={<AdminCreateBrand />} />
          <Route path="/admin/brand/update/:id" element={<AdminUpdateBrand />} />
          <Route path="/admin/testimonials" element={<AdminTestimonial />} />
          <Route path="/admin/testimonials/create" element={<AdminCreateTestimonial />} />
          <Route path="/admin/testimonials/update/:id" element={<AdminUpdateTestimonial />} />
          <Route path="/admin/product" element={<AdminProduct />} />
          <Route path="/admin/product/create" element={<AdminCreateProduct />} />
          <Route path="/admin/product/update/:id" element={<AdminUpdateProduct />} />
          <Route path="/admin/trendytreverse" element={<AdminTrendyTreverse />} />
          <Route path="/admin/user" element={<AdminUsers />} />
          <Route path="/admin/checkouts" element={<AdminCheckouts />} />
          <Route path="/admin/contactus" element={<AdminContactUs />} />

          <Route path="/*" element={<ErrorPage />} />
        </Routes>
      {!isAdmin && <Footer />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
