import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import HeroSection from "../../HeroSection";
import Sidebar from "../../Sidebar";
import formValidators from "../../Validator/formValidators";
import imageValidators from "../../Validator/imageValidators";
import {
  createTestimonial,
  getTestimonial,
} from "../../../Redux/ActionCreators/TestimonialActionCreators";

export default function AdminCreateTestimonial() {
  let [data, setData] = useState({
    name: "",
    message: "",
    pic: "",
    active: true,
  });

  let [errorMessage, setErrorMessage] = useState({
    name: "Name Field is Mendetory",
    message: "Message Field is Mendetory",
    pic: "Pic Field is Mandetory",
  });

  let [show, setShow] = useState(false);
  let navigate = useNavigate();

  let dispatch = useDispatch();
  let TestimonialStateData = useSelector((state) => state.TestimonialStateData);

  function getInputData(e) {
    let name = e.target.name;
    let value = e.target.files
      ? "/testimonial/" + e.target.files[0].name
      : e.target.value;
    if (name !== "active") {
      setErrorMessage((old) => {
        return {
          ...old,
          [name]: e.target.files ? imageValidators(e) : formValidators(e),
        };
      });
      setData((old) => {
        return {
          ...old,
          [name]: name === "active" ? (value === "1" ? true : false) : value,
        };
      });
    }
  }
  function postData(e) {
    e.preventDefault();
    let error = Object.values(errorMessage).find((x) => x !== "");
    if (error) setShow(true);
    else {
      let item = TestimonialStateData.find(
        (x) => x.name.toLocaleLowerCase() === data.name.toLocaleLowerCase()
      );
      if (item) {
        setShow(true);
        setErrorMessage((old) => {
          return {
            ...old,
            name: "Testimonial us Already exists",
          };
        });
      } else {
        dispatch(createTestimonial({ ...data }));
        navigate("/admin/testimonials");
      }
    }
  }
  useEffect(() => {
    (() => {
      dispatch(getTestimonial());
    })();
  }, [TestimonialStateData.length]);

  return (
    <>
      <HeroSection title="Admin" />
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <h5 className="text-light text-center bg-primary p-2">
              Create Testimonial{" "}
              <Link
                to="/admin/testimonials"
                className="fa fa-backward text-light float-end"
              ></Link>
            </h5>
            <form onSubmit={postData}>
              <div className="mb-3">
                <label>Name*</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Testimonial Name"
                  onChange={getInputData}
                  className={`form-control border-3 ${
                    show && errorMessage.name
                      ? "border-danger"
                      : "border-primary"
                  }`}
                />
                {show && errorMessage.name ? (
                  <p className="text-danger text-capitalize">
                    {errorMessage.name}
                  </p>
                ) : null}
              </div>
              <div className="mb-3">
                <label>Message*</label>
                <textarea
                  name="message"
                  placeholder="Message..."
                  rows={5}
                  onChange={getInputData}
                  className={`form-control border-3 ${
                    show && errorMessage.message
                      ? "border-danger"
                      : "border-primary"
                  }`}
                ></textarea>
                {show && errorMessage.name ? (
                  <p className="text-danger text-capitalize">
                    {errorMessage.message}
                  </p>
                ) : null}
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Pic*</label>
                  <input
                    type="file"
                    name="pic"
                    onChange={getInputData}
                    placeholder="Brand Pic"
                    className={`form-control border-3 ${
                      show && errorMessage.pic
                        ? "border-danger"
                        : "border-primary"
                    }`}
                  />
                  {show && errorMessage.pic ? (
                    <p className="text-danger text-capitalize">
                      {errorMessage.pic}
                    </p>
                  ) : null}
                </div>
                <div className="col-md-6 mb-3">
                  <label>Active*</label>
                  <select
                    name="active"
                    onChange={getInputData}
                    className="form-select border-3 border-primary"
                  >
                    <option value="1">Yes</option>
                    <option value="0">No</option>
                  </select>
                </div>
              </div>
              <div className="mb-3">
                <button
                  type="submit"
                  className="btn btn-primary w-100 btn-color"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
