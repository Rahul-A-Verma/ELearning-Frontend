import React, { useState, useLayoutEffect, useRef } from "react";
import "./auth.css";
import { Link, useNavigate } from "react-router-dom";
import { UserData } from "../../context/UserContext";
import gsap from "gsap";

const Verify = () => {
  const [otp, setOtp] = useState("");
  const { btnLoading, verifyOtp } = UserData();
  const navigate = useNavigate();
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
    await verifyOtp(Number(otp), navigate);
  };

  return (
    <div className="auth-page">
      <div ref={formRef} className="auth-form">
        <h2>Verification</h2>
        <p className="auth-subtitle">
          Enter the 6-digit OTP sent to your email to activate your account.
        </p>
        <form onSubmit={submitHandler}>
          <label htmlFor="verify-otp">Enter OTP</label>
          <input
            id="verify-otp"
            type="number"
            className="otp-input"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            placeholder="000000"
          />
          <button disabled={btnLoading} type="submit" className="common-btn">
            {btnLoading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>
        <p className="auth-footer-text">
          Need to change email? <Link to="/register">Go back</Link>
        </p>
      </div>
    </div>
  );
};

export default Verify;