import React from 'react'
import EnquiryPopup from '../Component/EnquiryPopup'
import About from '../Component/About'
import Features from '../Component/Features'
import Facts from '../Component/Facts'
import Testimonials from '../Component/Testimonials'
import Product from '../Component/Product'
import BestSeller from '../Component/BestSeller'

import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';

export default function Home() {
  let options = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    nav: false,
    items: 1
  }
  return (
    <>
      <EnquiryPopup />
      <div className="container-fluid py-5 mb-5 hero-header">
        <div className="container py-5">
          <div className="row g-5 align-items-center">
            <div className="col-md-12 col-lg-7">
              <h4 className="mb-3 text-secondary">100% Organic Foods</h4>
              <h1 className="mb-5 display-3 text-primary">Organic Veggies & Fruits Foods</h1>
              <div className="d-flex flex-column flex-sm-row gap-2">
                <input className="form-control border-2 border-secondary py-3 px-4 rounded-pill" type="number" placeholder="Search" />
                <button type="submit" className="btn btn-primary border-2 border-secondary py-3 px-4 rounded-pill text-white">Submit Now</button>
              </div>
            </div>
            <div className="col-md-12 col-lg-5">
              <div className="header-carousel">
                <OwlCarousel {...options}>
                  <div className="owl-carousel-item">
                    <img className="img-fluid" src="img/carousel1.jpg" style={{ height: "400px" }} alt="" />
                  </div>
                  <div className="owl-carousel-item">
                    <img className="img-fluid" src="img/carousel2.jpg" style={{ height: "400px" }} alt="" />
                  </div>
                  <div className="owl-carousel-item">
                    <img className="img-fluid" src="img/carousel3.jpg" style={{ height: "400px" }} alt="" />
                  </div>
                  <div className="owl-carousel-item">
                    <img className="img-fluid" src="img/carousel4.jpg" style={{ height: "400px" }} alt="" />
                  </div>
                  <div className="owl-carousel-item">
                    <img className="img-fluid" src="img/carousel5.jpg" style={{ height: "400px" }} alt="" />
                  </div>
                  <div className="owl-carousel-item">
                    <img className="img-fluid" src="img/carousel6.jpg" style={{ height: "400px" }} alt="" />
                  </div>
                  <div className="owl-carousel-item">
                    <img className="img-fluid" src="img/carousel7.jpg" style={{ height: "400px" }} alt="" />
                  </div>
                  <div className="owl-carousel-item">
                    <img className="img-fluid" src="img/carousel8.jpg" style={{ height: "400px" }} alt="" />
                  </div>
                  <div className="owl-carousel-item">
                    <img className="img-fluid" src="img/carousel9.jpg" style={{ height: "400px" }} alt="" />
                  </div>
                  <div className="owl-carousel-item">
                    <img className="img-fluid" src="img/carousel10.jpg" style={{ height: "400px" }} alt="" />
                  </div>
                  <button className="carousel-control-prev" type="button" data-bs-target="#carouselId" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                  </button>
                  <button className="carousel-control-next" type="button" data-bs-target="#carouselId" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                  </button>
                </OwlCarousel>
              </div>
            </div>
          </div>
        </div>
      </div>
      <About />
      <Features />
      <Product />
      <BestSeller />
      <Facts />
      <Testimonials />
    </>
  )
}
