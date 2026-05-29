import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import Sidebar from "../../Sidebar";
import HeroSection from "../../HeroSection";

import $ from "jquery";
import "datatables.net-dt/css/dataTables.dataTables.min.css";
import "datatables.net";

import {
  deleteProduct,
  getProduct,
} from "../../../Redux/ActionCreators/ProductActionCreators";

export default function AdminProduct() {
  const [data, setData] = useState([]);
  const dispatch = useDispatch();

  const ProductStateData = useSelector((state) => state.ProductStateData);

  const deleteRecord = (id) => {
    if (window.confirm("Are you sure want to delete")) {
      dispatch(deleteProduct({ id: id }));
      getAPIData();
    }
  };


  const getAPIData = () => {
    dispatch(getProduct());

    if (ProductStateData.length) setData(ProductStateData);
    else setData([]);

    const time = setTimeout(() => {
      $("#DataTable").DataTable();
    }, 500);
    return time;
  };

  useEffect(() => {
    const time = getAPIData();
    return () => clearTimeout(time);
  }, [ProductStateData.length]);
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
              Product{" "}
              <Link to="/admin/product/create">
                <i className="fa fa-plus text-light float-end"></i>
              </Link>
            </h5>
            <div className="table-responsive">
              <table
                className="table table-bordered table-striped table-hover"
                id="DataTable"
              >
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Maincategory</th>
                    <th>Subcategory</th>
                    <th>Brand</th>
                    <th>Color</th>
                    <th>Size</th>
                    <th>Base Price</th>
                    <th>Final Price</th>
                    <th>Discount</th>
                    <th>Stock</th>
                    <th>Stock Quantity</th>
                    <th>Pic</th>
                    <th>Active</th>
                    <th></th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(data) && data.length > 0 ? (
                    data.filter(Boolean).map((item, index) => (
                      <tr key={index}>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td>{item.maincategory}</td>
                        <td>{item.subcategory}</td>
                        <td>{item.brand}</td>
                        <td>{item.color}</td>
                        <td>{item.size}</td>
                        <td>&#8377;{item.basePrice}</td>
                        <td>&#8377;{item.discount}</td>
                        <td>&#8377;{item.finalPrice}</td>
                        <td
                          className={item.stock ? "text-sucess" : "text-danger"}
                        >
                          {item.stock ? "Yes" : "No"}
                        </td>
                        <td>{item.stockQuantity}</td>
                        <td>
                          <div style={{ width: 400 }}>
                            {Array.isArray(item.pic) && item.pic.length > 0 ? (
                              item.pic.map((picItem, index) => (
                                <Link
                                  key={index}
                                  to={`${process.env.REACT_APP_SERVER}${picItem}`}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <img
                                    src={`${process.env.REACT_APP_SERVER}${picItem}`}
                                    height={50}
                                    width={50}
                                    className="rounded me-2"
                                    alt="Product Image"
                                  />
                                </Link>
                              ))
                            ) : (
                              <p>No images available</p>
                            )}
                          </div>
                        </td>
                        <td>{item.active ? "Yes" : "No"}</td>
                        <td>
                          <Link
                            to={`/admin/product/update/${item.id}`}
                            className="btn btn-primary"
                          >
                            <i className="fa fa-edit"></i>
                          </Link>
                        </td>
                        <td>
                          <button
                            className="btn btn-danger"
                            onClick={() => deleteRecord(item.id)}
                          >
                            <i className="fa fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="16" className="text-center">
                        No Data available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
