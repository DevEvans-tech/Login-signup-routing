import React from "react";
import "./Header.css";
import { IoSearch } from "react-icons/io5";
import { FaShoppingCart, FaHeart, FaUserAlt } from "react-icons/fa";
import { TiThMenu, TiThMenuOutline } from "react-icons/ti";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  return (
    <div className="Header_container">
      <div className="Header_wrapper">
        <article className="Header_logo_container">
          {/* <img src={Icons} alt="" /> */}
        </article>
        <nav className="Header_nav_cont">
          <ul className="Header_holder">
            <li>HOME</li>
            <li>ABOUT</li>
            <li>CONTACT</li>
          </ul>
        </nav>
        <article className="Header_icons_container">
          <div className="Search_container">
            <div className="Search_wrapper">
              <input type="text" placeholder="Search" />
              <IoSearch className="search" />
            </div>
          </div>

          <div className="Profile_icons">
            <article className="cart_icon">
              <FaShoppingCart className="cart_icon_holder" />
              <div className="cart_holder_text">
                <span
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  0
                </span>
              </div>
            </article>

            <article className="cart_icon">
              <FaHeart className="cart_icon_holder" />
              <div className="cart_holder_text">
                <span
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  0
                </span>
              </div>
            </article>

            <FaUserAlt className="User_icon" />

            <div className="Menu_icon">
              <TiThMenu />
              {/* <TiThMenuOutline /> */}
            </div>
          </div>
        </article>
        <div className="btn-holder">
          <button onClick={() => navigate("/sign-up")}>Get started</button>
        </div>
      </div>
    </div>
  );
};

export default Header;
