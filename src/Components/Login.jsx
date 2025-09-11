import React, { useState } from "react";
import "./LoginStyle.css";
import {
  FaGoogle,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaLock,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { useNavigate, NavLink } from "react-router-dom";

const Login = () => {
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
  });

  console.log("input value", inputValue);
  const navigate = useNavigate();

  return (
    <div className="Login_container">
      <div className="Login_wrapper">
        <article className="Login_register">
          <div className="Register_holder">
            <h1>Hello, welcome!</h1>
            <span>Don't have an account?</span>
            <button onClick={() => navigate("/sign-up")}>Sign up</button>
          </div>
        </article>
        <article className="Login_page">
          <div className="Login_page_wrapper">
            <h1>Login</h1>
            <div className="Input_Holder">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={inputValue.email}
                onChange={(e) => setInputValue({ email: e.target.value })}
              />
              <MdEmail />
            </div>

            <div className="Input_Holder">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={inputValue.password}
                onChange={(e) => setInputValue({ password: e.target.value })}
              />
              <FaLock />
            </div>
            <NavLink to={"/forgot-password"}>
              <span>Forgot Password?</span>
            </NavLink>
            <button onClick={() => navigate("/")}>Login</button>
            <span>or login with social platforms</span>
            <div className="Social_icons">
              <div className="Icons">
                <FaGoogle />
              </div>
              <div className="Icons">
                <FaFacebookF />
              </div>
              <div className="Icons">
                <FaTwitter />
              </div>
              <div className="Icons">
                <FaLinkedinIn />
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default Login;
