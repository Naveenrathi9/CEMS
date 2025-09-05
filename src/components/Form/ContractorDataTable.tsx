"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useState } from "react";
import CustomModal from "../Layouts/CustomModal";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const User = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // 🔹 Filter states
  const [equipment, setEquipment] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Example data
  const data = Array.from({ length: 53 }, (_, i) => ({
    id: `WON-${1000 + i}`,
    company: `Company ${i + 1}`,
    equipment: i % 2 === 0 ? "Crane" : "Forklift",
    email: `user${i + 1}@example.com`,
    message: `This is a sample message ${i + 1}`,
    status: i % 2 === 0 ? "Approved" : "Pending",
    date: `2025-09-${(i % 30) + 1}`, // fake date
  }));

  // 🔍 Filter logic
  const filteredData = data.filter((row) => {
    const matchEquipment = equipment ? row.equipment === equipment : true;
    const matchFromDate = fromDate
      ? new Date(row.date) >= new Date(fromDate)
      : true;
    const matchToDate = toDate ? new Date(row.date) <= new Date(toDate) : true;
    return matchEquipment && matchFromDate && matchToDate;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // 🔹 Export to Excel
  const exportToExcel = () => {
    // Pick only required columns
    const exportRows = filteredData.map((row) => ({
      "Work Order No.": row.id,
      "Company Name": row.company,
      Equipment: row.equipment,
      "Email ID": row.email,
      Message: row.message,
      Status: row.status,
      Date: row.date,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "WorkOrders");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const dataBlob = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });
    saveAs(dataBlob, "WorkOrders.xlsx");
  };

  const Table = ({ rows }: { rows: any[] }) => (
    <div>
      {/* 🔹 Filter Bar with Export */}
      <div className="d-flex justify-content-between align-items-end mb-3 flex-wrap gap-2">
        <div className="d-flex gap-3 flex-wrap">
          <div className="col-md-3 col-12">
            <label className="form-label fw-semibold">Select Equipment</label>
            <select
              className="form-select"
              value={equipment}
              onChange={(e) => setEquipment(e.target.value)}
            >
              <option value="">All</option>
              <option value="Crane">Crane</option>
              <option value="Forklift">Forklift</option>
            </select>
          </div>

          <div className="col-md-3 col-12">
            <label className="form-label fw-semibold">From Date</label>
            <input
              type="date"
              className="form-control"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>

          <div className="col-md-3 col-12">
            <label className="form-label fw-semibold">To Date</label>
            <input
              type="date"
              className="form-control"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>

          <div>
            <button
              className="btn mt-4"
              style={{
                backgroundColor: "#476182",
                color: "white",
                minWidth: "100px",
              }}
              onClick={() => setCurrentPage(1)}
            >
              Search
            </button>
          </div>
        </div>
        {/* Export Button */}
        <div>
          <button className="btn btn-success mt-4" onClick={exportToExcel}>
            Export to Excel
          </button>
        </div>
      </div>

      {/* Table */}
      <div
        className="table-responsive"
        style={{ maxHeight: "400px", overflowY: "auto" }}
      >
        <table className="table table-bordered align-middle text-start">
          <thead className="table-light" style={{ position: "sticky", top: 0 }}>
            <tr>
              <th>Work Order No.</th>
              <th>Company Name</th>
              <th>Equipment</th>
              <th>Email ID</th>
              <th>Message</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.length > 0 ? (
              rows.map((row, i) => (
                <tr key={i}>
                  <td className="fw-bold text-primary">{row.id}</td>
                  <td>{row.company}</td>
                  <td>{row.equipment}</td>
                  <td>{row.email}</td>
                  <td>{row.message}</td>
                  <td>
                    {row.status === "Approved" ? (
                      <span className="badge bg-success px-2 py-1">
                        Approved
                      </span>
                    ) : (
                      <span className="badge bg-warning text-dark px-2 py-1">
                        Pending
                      </span>
                    )}
                  </td>
                  <td>{row.date}</td>
                  <td>
                    <button
                      className="btn btn-sm bg-custom-success"
                      onClick={() => setIsOpen(true)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center text-muted">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {filteredData.length > 0 && (
        <div className="d-flex justify-content-between align-items-center mt-3 flex-wrap">
          <div className="d-flex align-items-center gap-2">
            <select
              className="form-select form-select-sm"
              style={{ width: "120px" }}
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              {[10, 25, 50, 100].map((size) => (
                <option key={size} value={size}>
                  {size} Records
                </option>
              ))}
            </select>
            <span>
              {startIndex + 1}–
              {Math.min(startIndex + itemsPerPage, filteredData.length)} of{" "}
              {filteredData.length} records
            </span>
          </div>

          <div className="d-flex align-items-center gap-1">
            <button
              className="btn btn-sm btn-primary"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              ‹
            </button>
            {[...Array(totalPages)].map((_, i) => {
              const page = i + 1;
              if (
                page === 1 ||
                page === totalPages ||
                (page >= currentPage - 1 && page <= currentPage + 1)
              ) {
                return (
                  <button
                    key={page}
                    className={`btn btn-sm ${
                      currentPage === page ? "btn-dark" : "btn-secondary"
                    }`}
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </button>
                );
              }
              if (
                (page === currentPage - 2 && page > 1) ||
                (page === currentPage + 2 && page < totalPages)
              ) {
                return <span key={page}>...</span>;
              }
              return null;
            })}
            <button
              className="btn btn-sm btn-primary"
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="card shadow rounded-4 px-4 pb-4 pt-4">
      <Table rows={currentData} />

      {/* Modal (unchanged) */}
      <CustomModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Work Order Details"
      >
        {" "}
        <div className="filters">
          {" "}
          <div className="row form_grider d1">
            {" "}
            <div className="col-12 col-md-3">
              {" "}
              <p className="fw-bold mb-1">Work Order No.</p>{" "}
              <p className="text-gray-700">WON-1000</p>{" "}
            </div>{" "}
            <div className="col-12 col-md-3">
              {" "}
              <p className="fw-bold mb-1">Company Name</p>{" "}
              <p className="text-gray-700">Company 1</p>{" "}
            </div>{" "}
            <div className="col-12 col-md-3">
              {" "}
              <p className="fw-bold mb-1">Email ID</p>{" "}
              <p className="text-gray-700">user1@example.com</p>{" "}
            </div>{" "}
            <div className="col-12 col-md-3">
              {" "}
              <p className="fw-bold mb-1">Message</p>{" "}
              <p className="text-gray-700">This is a sample message</p>{" "}
            </div>{" "}
            <div className="col-12 col-md-3">
              {" "}
              <p className="fw-bold mb-1">Status</p>{" "}
              <p className="text-gray-700">Approved</p>{" "}
            </div>{" "}
          </div>{" "}
          <hr />{" "}
          <div className="row form_grider d1 p-0">
            {" "}
            {/* End Date */}{" "}
            <div className="col-6 col-md-6">
              {" "}
              <label className="block font-semibold mb-1">Email ID</label>{" "}
              <input
                type="email"
                className="form-control"
                placeholder="Enter Email ID"
              />{" "}
            </div>{" "}
            {/* Remarks */}{" "}
            <div className="col-12 col-md-12 mt-2">
              {" "}
              <label className="block font-semibold mb-1">Remarks</label>{" "}
              <textarea
                className="form-control"
                placeholder="Enter any remarks here..."
              />{" "}
            </div>{" "}
          </div>{" "}
          {/* Footer buttons same */}{" "}
          <div className="row mt-3">
            {" "}
            <div className="col-12">
              {" "}
              <div className="btnWrapper">
                {" "}
                <button className="btnNoicon red">Reject</button>{" "}
                <button className="btnNoicon green">Assign</button>{" "}
                {/* <button className="btnNoicon red">Cancel</button> */}{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </CustomModal>
    </div>
  );
};

export default ProtectedRoute(User);
