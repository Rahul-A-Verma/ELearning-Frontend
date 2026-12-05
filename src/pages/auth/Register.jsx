import React, { useState, useLayoutEffect, useRef } from "react";
import "./auth.css";
import { Link, useNavigate } from "react-router-dom";
import { UserData } from "../../context/UserContext";
import gsap from "gsap";

const Register = () => {
  const navigate = useNavigate();
  const { btnLoading, registerUser } = UserData();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");
  const formRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(formRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "all",
      });
    }, formRef);

    return () => ctx.revert();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (btnLoading) return;
    await registerUser(userName.trim(), email.trim(), password, navigate);
  };

  return (
    <div className="auth-page">
      <div ref={formRef} className="auth-form">
        <h2>Join LearnNest</h2>
        <p className="auth-subtitle">
          Create an account and verify your email with OTP.
        </p>
        <form onSubmit={submitHandler}>
          <label htmlFor="register-name">Full Name</label>
          <input
            id="register-name"
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
            placeholder="Your Name"
          />

          <label htmlFor="register-email">Email</label>
          <input
            id="register-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Email Address"
          />

          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Create Password"
          />

          <button type="submit" disabled={btnLoading} className="common-btn">
            {btnLoading ? "Processing..." : "Create Account"}
          </button>
        </form>
        <p className="auth-footer-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;