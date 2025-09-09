import React, { useState } from "react";
import "./ForgetStyle.css";
import { useNavigate } from "react-router-dom";
import { MdEmail } from "react-icons/md";

const Forget = () => {
  const [email, setEmail] = useState();
  const navigate = useNavigate();
  return (
    <div className="Forget_container">
      <div className="Forget_wrapper">
        <article className="Forget_register">
          <div className="Forget_holder">
            <h1>Hello, welcome!</h1>
            <span>Don't have an account?</span>
            <button onClick={() => navigate("/sign-up")}>Sign up</button>
          </div>
        </article>
        <article className="Forget_page">
          <div className="Forget_page_wrapper">
            <h1>Forgot password</h1>
            <div className="Input_holder">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <MdEmail />
            </div>
            <button>Forgot password</button>
          </div>
        </article>
      </div>
    </div>
  );
};

export default Forget;
