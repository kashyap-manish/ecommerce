import React, { useEffect, useState } from "react";
import HeroSection from "../Component/HeroSection";
import Testimonials from "../Component/Testimonials";
import Product from "../Component/Product";

import { getBrand } from "../Redux/ActionCreators/BrandActionCreators";
import { getMaincategory } from "../Redux/ActionCreators/MaincategoryActionCreators";
import { getSubcategory } from "../Redux/ActionCreators/SubcategoryActionCreators";
import { getProduct } from "../Redux/ActionCreators/ProductActionCreators";

import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";

export default function ShopPage() {
  let [maincategory, setMaincategory] = useState([]);
  let [subcategory, setSubcategory] = useState([]);
  let [brand, setBrand] = useState([]);
  let [product, setProduct] = useState([]);

  let [mc, setMc] = useState([]);
  let [sc, setSc] = useState([]);
  let [br, setBr] = useState([]);

  let [search, setSearch] = useState("");

  let [flag, setFlag] = useState(false);

  let [min, setMin] = useState(0);
  let [max, setMax] = useState(1000);

  let BrandStateData = useSelector((state) => state.BrandStateData);
  let MaincategoryStateData = useSelector(
    (state) => state.MaincategoryStateData
  );
  let SubcategoryStateData = useSelector((state) => state.SubcategoryStateData);
  let ProductStateData = useSelector((state) => state.ProductStateData);

  let dispatch = useDispatch();
  let searchQuery = useLocation().search;

  function postPriceFilter(e) {
    e.preventDefault();
    if (search === "") applyFilter(mc, sc, br, min, max);
    else postSearchPrice(min, max);
  }

  function postSearchPrice(min, max) {
    let data = ProductStateData.filter(
      (x) =>
        x.name?.toLocaleLowerCase().includes(search) ||
        x.maincategory?.toLocaleLowerCase() === search ||
        x.subcategory?.toLocaleLowerCase() === search ||
        x.brand?.toLocaleLowerCase() === search ||
        x.color?.toLocaleLowerCase() === search ||
        x.description?.toLocaleLowerCase().includes(search)
    );
    setProduct(
      data.filter((x) => x.final_price >= min && x.final_price <= max)
    );
  }

  function postSearch(e) {
    e.preventDefault();
    setProduct(
      ProductStateData.filter(
        (x) =>
          x.name?.toLocaleLowerCase().includes(search) ||
          x.maincategory?.toLocaleLowerCase() === search ||
          x.subcategory?.toLocaleLowerCase() === search ||
          x.brand?.toLocaleLowerCase() === search ||
          x.color?.toLocaleLowerCase() === search ||
          x.description?.toLocaleLowerCase().includes(search)
      )
    );
  }

  function applyFilter(mc, sc, br, min = -1, max = -1) {
    let data = [];
    // console.log(data);
    if (mc === "All" && sc === "All" && br === "All")
      data = ProductStateData.filter((x) => x.active);
    else if (mc !== "All" && sc === "All" && br === "All")
      data = ProductStateData.filter((x) => x.active && x.maincategory === mc);
    else if (mc === "All" && sc !== "All" && br === "All")
      data = ProductStateData.filter((x) => x.active && x.subcategory === sc);
    else if (mc === "All" && sc === "All" && br !== "All")
      data = ProductStateData.filter((x) => x.active && x.brand === br);
    else if (mc !== "All" && sc !== "All" && br === "All")
      data = ProductStateData.filter(
        (x) => x.active && x.maincategory === mc && x.subcategory === sc
      );
    else if (mc !== "All" && sc === "All" && br !== "All")
      data = ProductStateData.filter(
        (x) => x.active && x.maincategory === mc && x.brand === br
      );
    else if (mc === "All" && sc !== "All" && br !== "All")
      data = ProductStateData.filter(
        (x) => x.active && x.brand === br && x.subcategory === sc
      );
    else
      data = ProductStateData.filter(
        (x) =>
          x.active &&
          x.maincategory === mc &&
          x.brand === br &&
          x.subcategory === sc
      );

    if (min === -1 && max === -1) setProduct(data);
    else
      setProduct(
        data.filter((x) => x.finalPrice >= min && x.finalPrice <= max)
      );
  }

  function setFilter(mc, sc, br) {
    setMc(mc);
    setSc(sc);
    setBr(br);
    setSearch("");
    applyFilter(mc, sc, br);
  }

  useEffect(() => {
    (() => {
      dispatch(getMaincategory());
      if (MaincategoryStateData)
        setMaincategory(MaincategoryStateData.filter((x) => x.active));
    })();
  }, [MaincategoryStateData.length]);

  useEffect(() => {
    (() => {
      dispatch(getSubcategory());
      if (SubcategoryStateData)
        setSubcategory(SubcategoryStateData.filter((x) => x.active));
    })();
  }, [SubcategoryStateData.length]);

  useEffect(() => {
    (() => {
      dispatch(getBrand());
      if (BrandStateData) setBrand(BrandStateData.filter((x) => x.active));
    })();
  }, [BrandStateData.length]);

  useEffect(() => {
    (() => {
      dispatch(getProduct());
    })();
  }, [ProductStateData.length]);

  useEffect(() => {
    (() => {
      let query = new URLSearchParams(searchQuery);
      setFilter(
        query.get("mc") ?? "All",
        query.get("sc") ?? "All",
        query.get("br") ?? "All"
      );
    })();
  }, [ProductStateData.length, searchQuery]);

  useEffect(() => {
    (() => {
      dispatch(getProduct());
      if (ProductStateData.length)
        setProduct(ProductStateData.filter((x) => x.active));
    })();
  }, [ProductStateData.length]);
  return (
    <>
      <HeroSection title="Shop" />
      <div className="container-fluid my-3">
        <div className="row">
          <div className="col-12 d-md-none mb-2">
            <button
              className="btn btn-primary w-100"
              onClick={() => setFlag(!flag)}
            >
              <i className={`fa fa-${flag ? 'times' : 'filter'} me-2`}></i>
              {flag ? 'Hide Filters' : 'Show Filters'}
            </button>
          </div>
          <div className={`col-md-2 ${flag ? '' : 'd-none'} d-md-block`}>
            <div className="list-group mb-3">
              <Link
                to={`/shop?mc=All&sc=${sc}&br=${br}`}
                className="list-group-item list-group-item-action active"
                aria-current="true"
              >
                Maincategory
              </Link>
              <Link
                to={`/shop?mc="All"&sc=${sc}&br=${br}`}
                className="list-group-item list-group-item-action"
              >
                All
              </Link>
              {maincategory.map((item) => {
                return (
                  <Link
                    key={item.id}
                    to={`/shop?mc=${item.name}&sc=${sc}&br=${br}`}
                    className="list-group-item list-group-item-action"
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
            <div className="list-group mb-3">
              <Link
                to={`/shop?mc=${mc}&sc=All&br${br}`}
                className="list-group-item list-group-item-action active"
                aria-current="true"
              >
                Subcategory
              </Link>
              <Link
                to={`/shop?mc=${mc}&sc=All&br=${br}`}
                className="list-group-item list-group-item-action"
              >
                All
              </Link>
              {subcategory.map((item) => {
                return (
                  <Link
                    key={item.id}
                    to={`/shop?mc=All$sc=${item.name}&br=${br}`}
                    className="list-group-item list-group-item-action"
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
            <div className="list-group mb-3">
              <Link
                to={`/shop?mc=${mc}&sc=${sc}&br=All`}
                className="list-group-item list-group-item-action active"
                aria-current="true"
              >
                Brand
              </Link>
              <Link
                to={`/shop?mc=${mc}&sc=${sc}&br=All`}
                className="list-group-item list-group-item-action"
              >
                All
              </Link>
              {brand.map((item) => {
                return (
                  <Link
                    key={item.id}
                    to={`/shop?mc=${mc}&sc=${sc}&br=All`}
                    className="list-group-item list-group-item-action"
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
            <div className="mb-3">
              <h5 className="bg-primary text-center p-2 text-light">
                Price Range
              </h5>
              <form onSubmit={postPriceFilter}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label>Min Amount</label>
                    <input
                      type="number"
                      name="min"
                      onChange={(e) => setMin(e.target.value)}
                      className="form-control border-3 border-primary"
                      value={min}
                      placeholder="Min Amount"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Max Amount</label>
                    <input
                      type="number"
                      name="max"
                      onChange={(e) => setMax(e.target.value)}
                      className="form-control border-3 border-primary"
                      value={max}
                      placeholder="Max Amount"
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <button type="submit" className="btn btn-primary w-100">
                    Apply Filter
                  </button>
                </div>
              </form>
            </div>
          </div>
          <div className="col-md-10">
            <div className="row">
              <div className="col-md-9">
                <form onSubmit={postSearch}>
                  <div className="btn-group w-100">
                    <input
                      type="search"
                      name="search"
                      value={search}
                      onChange={(e) =>
                        setSearch(e.target.value.toLocaleLowerCase())
                      }
                      className="form-control border-3 border-primary"
                      placeholder="Search Products by Name, Maincategory, Subcategory, Brand, Color, Description..."
                    />
                    <button type="submit" className="btn btn-primary">
                      <i className="fa fa-search"></i>
                    </button>
                  </div>
                </form>
              </div>
              <div className="col-md-3">
                <select
                  name="sort"
                  className="form-select border-3 border-primary"
                  onChange={(e) => applyFilter(e.target.value)}
                >
                  <option value="1">Latest</option>
                  <option value="2">Price : High to Low</option>
                  <option value="3">Price : Low to High</option>
                </select>
              </div>
            </div>
            <Product />
          </div>
        </div>
      </div>
      <Testimonials />
    </>
  );
}
