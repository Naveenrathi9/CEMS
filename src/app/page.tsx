"use client";
import { useState } from "react";
import { Formik } from "formik";
import { signIn } from "next-auth/react";
import useLogin from "@/hooks/useLogin";
import Image from "next/image";

const initialValues = {
  mobile: "",
  password: "",
};

export default function Home() {
  const LoginFunction = useLogin();

  const [showModal, setShowModal] = useState(false);
  const [animationClass, setAnimationClass] = useState("");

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
        {/* <div className="loginWrapper__title">Sign in</div> */}
        <div className="loginWrapper__form">
          <div className="loginWrapper__form--Btn">
            <button
              className="loginBtn"
              onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            >
              Continue with Google
            </button>
            {/* You can also add a redirect after login for other login methods */}
            <Image
              width={25}
              height={25}
              src="/images/svg/googlelogo.svg"
              alt="google logo image"
              className="img-fluid u-image"
            />
          </div>
          <div className="loginWrapper__form--info">
            <div className="desc">Or Login as Guest</div>
          </div>
          <Formik
            initialValues={initialValues}
            enableReinitialize={true}
            onSubmit={async (values: any) => {
              const data = {
                accessToken: "123456",
                user: {
                  mobile: values.mobile,
                  password: values.password,
                  role: "f8b8e15d-cce3-4d3e-afbc-bb8cf97b6bb1",
                  roleCode: values.mobile === "9999999999" ? "NA" : "USER",
                },
              };
              LoginFunction(data);
              // Redirect to dashboard after login
              window.location.href = "/dashboard";
            }}
          >
            {({
              values,
              touched,
              errors,
              handleChange,
              handleBlur,
              handleSubmit,
            }) => (
              <form onSubmit={handleSubmit}>
                <div className="form_grider d1 loginWrapper__form--input">
                  <div className="position-relative inputWrapper">
                    <input
                      type="text"
                      value={values.mobile}
                      name="mobile"
                      className="inputBox mb-3"
                      placeholder="Mobile No."
                      onChange={handleChange}
                    />
                    <img
                      width="10"
                      height="10"
                      alt="Mobile icon"
                      className="img-fluid u-icon"
                      src="/images/svg/mobile.svg"
                    />
                  </div>
                  <div className="loginWrapper__btn">
                    <button type="submit" className="btn primary themeBlue">
                      Request OTP
                    </button>
                    <button
                      type="button"
                      className="btn primary orange"
                      onClick={handleContractorClick}
                    >
                      Contractor Request
                    </button>
                  </div>
                </div>
              </form>
            )}
          </Formik>
        </div>
      </div>

      {/* Fade styles */}
      <style jsx global>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transform: scale(0.95);
          transition: opacity 0.3s ease, transform 0.3s ease;
          z-index: 9999;
        }
        .modal-overlay.fade-in {
          opacity: 1;
          transform: scale(1);
        }
        .modal-overlay.fade-out {
          opacity: 0;
          transform: scale(0.95);
        }
        .modal-content {
          background: #fff;
          padding: 30px;
          border-radius: 10px;
          width: 90%;
          max-width: 500px;
          text-align: left;
          position: relative;
        }
        .modal-form input {
          padding: 8px;
          border-radius: 5px;
          border: 1px solid #ccc;
          width: 100%;
          margin-bottom: 10px;
        }
        .modal-buttons {
          text-align: right;
          margin-top: 15px;
        }
        .cancel-btn {
          padding: 8px 15px;
          background-color: #ccc;
          border: none;
          border-radius: 5px;
          margin-right: 10px;
        }
        .submit-btn {
          padding: 8px 15px;
          background-color: #007bff;
          color: #fff;
          border: none;
          border-radius: 5px;
        }
        .modal-title {
          margin-bottom: 20px;
        }
      `}</style>
    </>
  );
}
