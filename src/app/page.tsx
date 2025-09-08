"use client";
import { useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup"; // ✅ for validation
import { signIn } from "next-auth/react";
import useLogin from "@/hooks/useLogin";
import Image from "next/image";

const initialValues = {
  username: "",
  password: "",
};

const LoginSchema = Yup.object().shape({
  username: Yup.string().required("Username is required"),
  password: Yup.string().required("Password is required"),
});

export default function Home() {
  const LoginFunction = useLogin();

  const [showModal, setShowModal] = useState(false);
  const [animationClass, setAnimationClass] = useState("");
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [contractorForm, setContractorForm] = useState({
    workOrderNo: "",
    email: "",
    department: "",
    file: null,
  });

  const handleContractorClick = () => {
    setShowModal(true);
    setTimeout(() => setAnimationClass("fade-in"), 10);
  };

  const closeModal = () => {
    setAnimationClass("fade-out");
    setTimeout(() => {
      setShowModal(false);
      setAnimationClass("");
      setContractorForm({
        workOrderNo: "",
        email: "",
        department: "",
        file: null,
      });
    }, 300);
  };

  const handleContractorChange = (e: any) => {
    const { name, value, files } = e.target;
    if (name === "file") {
      setContractorForm({ ...contractorForm, file: files[0] });
    } else {
      setContractorForm({ ...contractorForm, [name]: value });
    }
  };

  const handleContractorSubmit = () => {
    console.log("Contractor Form Data: ", contractorForm);
    closeModal();
  };

  return (
    <>
      {/* Main UI */}
      <div className="mediaLs">
        <img
          width="50px"
          height="50px"
          alt="vector image"
          src="/images/content-images/icon-1.png"
          className="img-fluid u-image"
        />
      </div>
      <div className="mediaRs">
        <img
          width="50px"
          height="50px"
          alt="vector image"
          src="/images/svg/logo-black.svg"
          className="img-fluid u-image"
        />
      </div>
      <div className="loginWrapper">
        <div className="d-flex justify-content-between mb-3">
          <h4>Sign in</h4>
          <h4 className="float-right">CEMS</h4>
        </div>

        <div className="loginWrapper__form">
          {/* Manual Login Form */}
          <Formik
            initialValues={initialValues}
            validationSchema={LoginSchema}
            onSubmit={async (values: any) => {
              setLoading(true);
              setLoginError(""); // Clear previous errors
              try {
                const response = await fetch("http://localhost:8080/auth/token", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(values),
                });

                if (!response.ok) {
                  const errorData = await response.json();
                  throw new Error(errorData.message || "Invalid login credentials");
                }

                const data = await response.json();

                // Transform data to match useLogin hook expectations
                const loginData = {
                  accessToken: data.token,
                  user: {
                    name: data.name || data.username,
                    email: data.email || data.username,
                    roleCode: data.roleCode || 'USER',
                    username: data.username,
                    roles: data.roles || []
                  }
                };

                // Call the login hook which handles Redux state and routing
                LoginFunction(loginData);

              } catch (err: any) {
                console.error("Login error:", err);
                setLoginError(err.message || "Login failed. Please check your username and password.");
              } finally {
                setLoading(false);
              }
            }}
          >
            {({ values, errors, touched, handleChange, handleSubmit }) => (
              <form onSubmit={handleSubmit}>
                <div className="form_grider d1 loginWrapper__form--input">
                  <div className="position-relative inputWrapper">
                    <input
                      type="text"
                      value={values.username}
                      name="username"
                      className="inputBox mb-2"
                      placeholder="User Name"
                      onChange={handleChange}
                    />
                    {errors.username && touched.username && (
                      <div className="error">{String(errors.username)}</div>
                    )}
                  </div>
                  <div className="position-relative inputWrapper">
                    <input
                      type="password"
                      value={values.password}
                      name="password"
                      className="inputBox mb-2"
                      placeholder="Password"
                      onChange={handleChange}
                    />
                    {errors.password && touched.password && (
                      <div className="error">{String(errors.password)}</div>
                    )}
                  </div>
                  {/* Error Message */}
                  {loginError && (
                    <div className="alert alert-danger mb-3" role="alert">
                      {loginError}
                    </div>
                  )}
                  
                  <div className="loginWrapper__btn">
                    <button type="submit" className="btn primary themeBlue w-100" disabled={loading}>
                      {loading ? "Logging in..." : "Login"}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </Formik>

          {/* Divider */}
          <div className="loginWrapper__form--info">
            <div className="desc">Or</div>
          </div>

          {/* Google Login */}
          <div className="loginWrapper__form--Btn">
            <button
              className="loginBtn"
              onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            >
              <Image
                width={20}
                height={20}
                src="/images/svg/googlelogo.svg"
                alt="google logo"
                className="img-fluid u-image mr-2"
              />
              Sign in with Google
            </button>
          </div>

          {/* Contractor Request */}
          <div className="loginWrapper__form--Btn mt-3">
            <button
              type="button"
              className="btn primary orange"
              onClick={handleContractorClick}
            >
              Contractor Request
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className={`modal-overlay ${animationClass}`}>
          <div className="modal-content">
            <h4 className="modal-title">Contractor Request</h4>
            <div className="modal-form">
              <input
                type="text"
                name="workOrderNo"
                placeholder="Work Order No."
                value={contractorForm.workOrderNo}
                onChange={handleContractorChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Email ID"
                value={contractorForm.email}
                onChange={handleContractorChange}
              />
              <input
                type="text"
                name="department"
                placeholder="Department"
                value={contractorForm.department}
                onChange={handleContractorChange}
              />
              <input
                type="file"
                name="file"
                onChange={handleContractorChange}
              />
            </div>
            <div className="modal-buttons">
              <button className="cancel-btn" onClick={closeModal}>
                Cancel
              </button>
              <button className="submit-btn" onClick={handleContractorSubmit}>
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
