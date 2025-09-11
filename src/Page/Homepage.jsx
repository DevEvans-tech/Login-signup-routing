import React from "react";
import "./Homepage.css";
import Header from "../Components/Header";
import Product from "../Components/Product";

const Homepage = () => {
  return (
    <div className="Home_page">
      <Header />
      <Product />
    </div>
  );
};

export default Homepage;
