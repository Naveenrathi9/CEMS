"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Link from "next/link";
import { useState } from "react";

const User = () => {
  const [formData, setFormData] = useState({
    chargeable: "",

    // YES fields
    workOrder: "",
    yesEmail: "",
    yesMobile: "",
    yesApprover: "",

    // NO fields
    debitCostCenter: "",
    noEmail: "",
    noMobile: "",
    customerCode: "",
    noApprover: "",

    // common fields
    typeOfChange: "",
    configuration: "MAIN BOOM",
    length: "",
    capacity: "",
    workLocation: "",
    jobDescription: "",
    weight: "",
    startDate: "",
    endDate: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="container-fluid">
      <div className="admin-boxContainer d3">
        <div className="adminAction">
          <div className="adminAction__title d-flex align-items-center gap-1">
            <span className="icon">
              <img
                width="15"
                height="15"
                alt="icon"
                src="/images/svg/arrow-left-grey.svg"
                className="img-fluid u-image"
              />
            </span>

            {/* Dashboard link */}
            <Link href="/dashboard" className="text-primary fw-semibold">
              Dashboard
            </Link>

            {/* Separator */}
            <span className="mx-1">/</span>

            {/* Current page */}
            <span className="fw-bold text-dark">Create Request</span>
          </div>
        </div>
      </div>

      {/* Card wrapper */}
      <div className="card shadow rounded-4 px-4 pb-4 ">
        <form className="form mt-4">
          {/* Nature of Job */}
          <div className="mb-4">
            <label
              className="form-label"
              style={{ color: "#F37021", fontWeight: 700, fontSize: "1.1rem" }}
            >
              Nature of Job:
            </label>
            <div className="d-flex align-items-center gap-4 mt-2 mb-3">
              {["Breakdown", "Shutdown", "Project"].map((job) => (
                <div className="form-check" key={job}>
                  <input
                    className="form-check-input"
                    type="radio"
                    name="typeOfChange"
                    id={job}
                    value={job}
                    checked={formData.typeOfChange === job}
                    onChange={handleInputChange}
                  />
                  <label className="form-check-label" htmlFor={job}>
                    {job}
                  </label>
                </div>
              ))}
            </div>
            <hr />
          </div>

          {/* Configuration, Length, Capacity, Location */}
          <div className="row mb-4">
            <div className="col-md-3">
              <label className="form-label fw-bold">Configuration</label>
              <select
                name="configuration"
                className="form-select"
                value={formData.configuration}
                onChange={handleInputChange}
              >
                <option value="MAIN BOOM">MAIN BOOM</option>
                <option value="JIB">JIB</option>
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">Length</label>
              <select
                name="length"
                className="form-select"
                value={formData.length}
                onChange={handleInputChange}
              >
                <option value="">Select</option>
                <option value="10m">10 m</option>
                <option value="20m">20 m</option>
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">Capacity (ton)</label>
              <select
                name="capacity"
                className="form-select"
                value={formData.capacity}
                onChange={handleInputChange}
              >
                <option value="">Select</option>
                <option value="10">10 ton</option>
                <option value="20">20 ton</option>
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">Work Location</label>
              <input
                type="text"
                name="workLocation"
                className="form-control"
                placeholder="Work location"
                value={formData.workLocation}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Job Description */}
          <div className="mb-4">
            <label className="form-label fw-bold">Job Description</label>
            <input
              type="text"
              name="jobDescription"
              className="form-control"
              placeholder="Job Description"
              value={formData.jobDescription}
              onChange={handleInputChange}
            />
          </div>

          {/* Weight + Dates */}
          <div className="row mb-4">
            <div className="col-md-4">
              <label className="form-label fw-bold">Weight of Material</label>
              <input
                type="text"
                name="weight"
                className="form-control"
                placeholder="Weight of Material"
                value={formData.weight}
                onChange={handleInputChange}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-bold">
                Requirement Start Date & In Time
              </label>
              <input
                type="datetime-local"
                name="startDate"
                className="form-control"
                value={formData.startDate}
                onChange={handleInputChange}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-bold">
                Requirement End Date & In Time
              </label>
              <input
                type="datetime-local"
                name="endDate"
                className="form-control"
                value={formData.endDate}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Chargeable to Contractor */}
          <div className="mb-4">
            <label className="form-label fw-bold">
              Chargeable to Contractor:
            </label>
            <div className="d-flex align-items-center gap-3 mt-2">
              {/* Yes option */}
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="chargeable"
                  value="Yes"
                  checked={formData.chargeable === "Yes"}
                  onChange={handleInputChange}
                />
                <label className="form-check-label">Yes</label>
              </div>

              {/* No option */}
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="chargeable"
                  value="No"
                  checked={formData.chargeable === "No"}
                  onChange={handleInputChange}
                />
                <label className="form-check-label">No</label>
              </div>
            </div>

            {/* NO fields */}
            {formData.chargeable === "No" && (
              <div className="row mt-3">
                <div className="col-md-3">
                  <input
                    type="text"
                    name="debitCostCenter"
                    className="form-control"
                    placeholder="Debit to Cost Center"
                    value={formData.debitCostCenter}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="col-md-3">
                  <input
                    type="tel"
                    name="noMobile"
                    className="form-control"
                    placeholder="Mobile No."
                    value={formData.noMobile}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="col-md-3">
                  <input
                    type="email"
                    name="noEmail"
                    className="form-control"
                    placeholder="Email ID"
                    value={formData.noEmail}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="col-md-3">
                  <input
                    type="text"
                    name="customerCode"
                    className="form-control"
                    placeholder="Customer Code"
                    value={formData.customerCode}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="col-md-3 mt-3">
                  <select
                    name="noApprover"
                    className="form-select"
                    value={formData.noApprover}
                    onChange={handleInputChange}
                  >
                    <option value="">Select Approver</option>
                    <option value="approver1@mail.com">Approver 1</option>
                    <option value="approver2@mail.com">Approver 2</option>
                  </select>
                </div>
              </div>
            )}

            {/* YES fields */}
            {formData.chargeable === "Yes" && (
              <div className="row mt-3">
                <div className="col-md-3">
                  <input
                    type="text"
                    name="workOrder"
                    className="form-control"
                    placeholder="Work Order Number"
                    value={formData.workOrder}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="col-md-3">
                  <input
                    type="email"
                    name="yesEmail"
                    className="form-control"
                    placeholder="Email ID"
                    value={formData.yesEmail}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="col-md-3">
                  <input
                    type="tel"
                    name="yesMobile"
                    className="form-control"
                    placeholder="Mobile No."
                    value={formData.yesMobile}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="col-md-3">
                  <select
                    name="yesApprover"
                    className="form-select"
                    value={formData.yesApprover}
                    onChange={handleInputChange}
                  >
                    <option value="">Select Approver</option>
                    <option value="approver1@mail.com">Approver 1</option>
                    <option value="approver2@mail.com">Approver 2</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Submit Button */}
          {/* Submit Button */}
          <div className="d-flex justify-content-end mt-10">
            <button
              type="submit"
              className="iconBtn green"
              style={{
                width: "120px",
                height: "38px",
                fontSize: "18px",
                borderRadius: "5px",
                fontWeight: 500,
              }}
            >
              Submit
            </button>
          </div>
        </form>
      </div>
      {/* Card wrapper ends */}
    </div>
  );
};

export default ProtectedRoute(User);
