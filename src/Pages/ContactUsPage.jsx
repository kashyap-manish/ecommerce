import React, { useState } from "react";
import HeroSection from "../Component/HeroSection";
import Features from "../Component/Features";
import About from "../Component/About";
import Testimonials from "../Component/Testimonials";
import { useDispatch } from "react-redux";
import { createContactUs } from "../Redux/ActionCreators/ContactUsActionCreators";

export default function ContactUsPage() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    dispatch(createContactUs({ ...form, date: new Date().toISOString() }));
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <>
      <HeroSection title="ContactUs" />
      <div className="container-fluid contact py-5">
        <div className="container py-5">
          <div className="p-5 bg-light rounded">
            <div className="row g-4">
              <div className="col-12">
                <div className="text-center mx-auto" style={{ maxWidth: "700px" }}>
                  <h1 className="text-primary">Get in touch</h1>
                </div>
              </div>
              <div className="col-lg-12">
                <iframe
                  className="rounded w-100"
                  style={{ height: "400px" }}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387191.33750346623!2d-73.97968099999999!3d40.6974881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sbd!4v1694259649153!5m2!1sen!2sbd"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div className="col-lg-7">
                {sent && <div className="alert alert-success">Message sent successfully!</div>}
                <form onSubmit={handleSubmit}>
                  <input required type="text" name="name" value={form.name} onChange={handleChange} className="w-100 form-control border-0 py-3 mb-4" placeholder="Your Name" />
                  <input required type="email" name="email" value={form.email} onChange={handleChange} className="w-100 form-control border-0 py-3 mb-4" placeholder="Enter Your Email" />
                  <textarea required name="message" value={form.message} onChange={handleChange} className="w-100 form-control border-0 mb-4" rows="5" placeholder="Your Message"></textarea>
                  <button className="w-100 btn form-control border-secondary py-3 bg-white text-primary" type="submit">Submit</button>
                </form>
              </div>
              <div className="col-lg-5">
                <div className="d-flex p-4 rounded mb-4 bg-white">
                  <i className="fas fa-map-marker-alt fa-2x text-primary me-4"></i>
                  <div><h4>Address</h4><p className="mb-2">A-16 GandhiChowk, Chapra, Bihar</p></div>
                </div>
                <div className="d-flex p-4 rounded mb-4 bg-white">
                  <i className="fas fa-envelope fa-2x text-primary me-4"></i>
                  <div><h4>Mail Us</h4><p className="mb-2">info@trendytraverse.com</p></div>
                </div>
                <div className="d-flex p-4 rounded bg-white">
                  <i className="fas fa-phone-alt fa-2x text-primary me-4"></i>
                  <div><h4>Mobile No</h4><p className="mb-2">+91 1234567890</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Features />
      <About />
      <Testimonials />
    </>
  );
}
