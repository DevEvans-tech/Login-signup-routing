import React, { useState } from "react";
import {
  FaGoogle,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaUserAlt,
  FaLock,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "./SignUpStyle.css";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [fullName, setFullName] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();

  const navigate = useNavigate();
  return (
    <div className="Signup_container">
      <div className="Signup_wrapper">
        <article className="Signup_page">
          <div className="Signup_page_wrapper">
            <h1>Sign up</h1>
            <div className="input_holder">
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <FaUserAlt />
            </div>
            <div className="input_holder">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <MdEmail />
            </div>

            <div className="input_holder">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <FaLock />
            </div>

            <button>Sign up</button>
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
        <article className="Signup_register">
          <div className="Signup_holder">
            <h1>welcome back!</h1>
            <span>Already have an account?</span>
            <button onClick={() => navigate("/")}>Login</button>
          </div>
        </article>
      </div>
    </div>
  );
};

export default SignUp;
