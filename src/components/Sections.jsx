import React, { useEffect, useState } from "react";
import "../assets/styles/_Home.scss";
import { Link } from "react-router-dom";
import axios from "axios";
import Onlinegroceryshopping from "../../public/images/Onlinegroceryshopping.jpg";
import offShopping from "../../public/images/offShopping.jpg";

import { useTranslation } from "react-i18next";

import left from "../../public/images/left.svg";
import ProductCard from "./ProductCard";
import SwiperComponent from "./SwiperComponent";
import DowenloadApp from "./app";
import { useQuery } from "@tanstack/react-query";

const Sections = () => {
  const [products, setProducts] = useState([]);

  const GetProducts = async () => {
    const res = await axios.get("https://fakestoreapi.com/products");
    setProducts(res.data);
  };

  const dataQuery = useQuery({
    queryKey: ["products"],
    queryFn: GetProducts
  });

  return (



    <section className="Home_sections">
      {/*Types Section Cards */}

      {/* <div className="container">
        <div className="shopping_Types">
          <div className="row">
            <div className="col-12 col-lg-6">
              <div className="Types_Card">
                <img src={Onlinegroceryshopping} alt="" />
                <h3 className="Types_name">names</h3>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="Types_Card">
                <img src={offShopping} alt="" />
                <h3 className="Types_name">names</h3>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      {/* Category Main Section Cards */}
      <div
        style={{
          backgroundColor: "#f0f0f0",
          width: "100%",
          boxShadow: "rgba(17, 12, 46, 0.15) 0px 48px 100px 0px",
          padding: "25px"
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-12 col-lg-12">
              <div className="section_title">
                <h2> الاقسام</h2>
                <Link to="category" className="Link_title">
                  عرض الكل<img src={left} alt="left" />
                </Link>
              </div>
            </div>
          </div>

          <div className="row p-2">
            <SwiperComponent />
          </div>
        </div>
      </div>
      <DowenloadApp />
      {/* products Main Section Cards */}
      <div className="container mt-1 p-1">
        <div className="row">
          <div className="col-12 col-lg-12">
            <div className="section_title">
              <h2> احدث المنتجات</h2>
              <Link to="products" className="Link_title">
                عرض الكل<img src={left} alt="left" />
              </Link>
            </div>
          </div>
        </div>

        <div className="row mt-5">
          {products &&
            products.map(product => {
              return (
                <div className="col-12 col-lg-3 mb-3" key={product.id}>
                  <ProductCard
                    ImgUrl={product.image}
                    title={product.title}
                    PriceAfter={product.price}
                    PricePefore={product.price}
                    discount={product.rating.count}
                  />
                </div>
              );
            })}
        </div>
      </div>
    </section>
    


  );
};

export default Sections;
