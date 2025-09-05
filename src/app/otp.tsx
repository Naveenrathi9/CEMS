"use client";
import { Formik } from "formik";
import useLogin from "@/hooks/useLogin";
import Image from "next/image";
import { useState, useEffect } from "react";

const initialValues = {
  mobile: "",
  otp: ["", "", "", ""],
};

export default function Home() {
  const LoginFunction = useLogin();
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [secondsLeft, setSecondsLeft] = useState(30); // 30 seconds timer

  // handle OTP digit change
  const handleOtpChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const value = e.target.value;
    if (!/^[0-9]?$/.test(value)) return;
    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  // countdown effect
  useEffect(() => {
    if (secondsLeft === 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  // handle resend click
  const handleResend = () => {
    setSecondsLeft(30); // reset timer
    setOtp(["", "", "", ""]); // clear otp fields
    // here you can also trigger your OTP resend API
  };

  return (
    <>
      <div className="mediaLs">
        <img
          width="50"
          height="50"
          alt="vector image"
          src="/images/content-images/icon-1.png"
          className="img-fluid u-image"
        />
      </div>
      <div className="mediaRs">
        <img
          width="50"
          height="50"
          alt="vector image"
          src="/images/svg/logo-black.svg"
          className="img-fluid u-image"
        />
      </div>
      <div className="loginWrapper">
        <div className="loginWrapper__title">OTP verification</div>

        <p
          className="loginWrapper__subtitle text-muted mb-4"
          style={{ fontSize: "0.9rem" }}
        >
          Please enter the OTP sent to your
          <br />
          registered Mobile Number
        </p>

        <div className="loginWrapper__form">
          {/* OTP Inputs */}
          <div className="loginWrapper__form--Otp d-flex justify-content-center gap-2 mb-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength={1}
                className="otpBox text-center"
                value={digit}
                onChange={(e) => handleOtpChange(e, index)}
                style={{
                  width: "40px",
                  height: "40px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                }}
              />
            ))}
          </div>

          {/* Remaining time + resend */}
          <div className="text-center mb-4" style={{ fontSize: "0.85rem" }}>
            <div>
              <strong>Remaining time: </strong>
              00:{secondsLeft.toString().padStart(2, "0")}
            </div>
            <div>
              Didn’t get the code?{" "}
              <button
                type="button"
                className="btn btn-link p-0 resend-btn"
                style={{
                  textDecoration: "underline",
                  fontSize: "0.85rem",
                  color: "#007bff",
                }}
                disabled={secondsLeft !== 0}
                onClick={handleResend}
              >
                Resend
              </button>
            </div>
          </div>

          <Formik
            initialValues={initialValues}
            enableReinitialize={true}
            onSubmit={async (values: any) => {
              const data = {
                accessToken: otp.join(""),
                user: {
                  mobile: values.mobile,
                  password: "",
                  role: "f8b8e15d-cce3-4d3e-afbc-bb8cf97b6bb1",
                  roleCode: values.mobile === "9999999999" ? "NA" : "USER",
                },
              };
              LoginFunction(data);
            }}
          >
            {({ values, handleChange, handleSubmit }) => (
              <form onSubmit={handleSubmit}>
                <div className="form_grider d1 loginWrapper__form--input">
                  <div className="loginWrapper__btn">
                    <button type="submit" className="btn primary themeBlue">
                      Verify OTP
                    </button>
                    <button type="button" className="btn primary orange">
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            )}
          </Formik>
        </div>
      </div>
    </>
  );
}
