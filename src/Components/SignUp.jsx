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
  const [input, setInput] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  console.log("input", input);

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
                value={input.fullName}
                onChange={(e) =>
                  setInput({ ...input, fullName: e.target.value })
                }
              />
              <FaUserAlt />
            </div>
            <div className="input_holder">
              <input
                type="email"
                placeholder="Email"
                value={input.email}
                onChange={(e) => setInput({ ...input, email: e.target.value })}
              />
              <MdEmail />
            </div>

            <div className="input_holder">
              <input
                type="password"
                placeholder="Password"
                value={input.password}
                onChange={(e) =>
                  setInput({ ...input, password: e.target.value })
                }
              />
              <FaLock />
            </div>

            <button onClick={() => navigate("/")}>Sign up</button>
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
            <p>Already have an account?</p>
            <button onClick={() => navigate("/login")}>Login</button>
          </div>
        </article>
      </div>
    </div>
  );
};

export default SignUp;
