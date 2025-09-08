"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useState } from "react";
import * as XLSX from "xlsx";

const User = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);

  // 🔍 Filters
  const [selectedEquipment, setSelectedEquipment] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Mock datasets
  const equipments = ["Crane", "Bulldozer", "Excavator", "Truck", "Loader"];
  const sites = ["Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad"];
  const workTasks = [
    "Foundation Work",
    "Welding",
    "Excavation",
    "Transport",
    "Assembly",
  ];

  // Helper to format date yyyy-mm-dd → dd-mm-yyyy
  const formatDate = (d: string) => {
    const [y, m, day] = d.split("-");
    return `${day}-${m}-${y}`;
  };

  // Random time generator
  const randomTime = () => {
    const hour = 8 + Math.floor(Math.random() * 6);
    const min = Math.random() > 0.5 ? "00" : "30";
    return `${hour.toString().padStart(2, "0")}:${min}`;
  };

  // Mock Data
  const data = Array.from({ length: 53 }, (_, i) => {
    const equipment = equipments[i % equipments.length];
    const site = sites[i % sites.length];
    const workDetails = workTasks[i % workTasks.length];
    const inTime = randomTime();
    const outTime = randomTime();
    const totalHours = 6 + (i % 4);
    const hoursDeducted = i % 3;
    const unitRate = 400 + (i % 5) * 100;
    const totalAmount = (totalHours - hoursDeducted) * unitRate;

    const date = `2025-08-${String((i % 30) + 1).padStart(2, "0")}`;

    return {
      equipment,
      date,
      site,
      workDetails,
      inTime,
      outTime,
      totalHours,
      hoursDeducted,
      workOrder: `WON-${1000 + i}`,
      costCenter: `CC-${200 + i}`,
      wbs: `WBS-${300 + i}`,
      siteIC: `IC-${400 + i}`,
      changeType: i % 2 === 0 ? "Addition" : "Deduction",
      unitRate,
      totalAmount,
      customerCode: `CUST-${500 + i}`,
    };
  });

  // Apply filters
  const filteredData = data.filter((row) => {
    const matchEquipment = selectedEquipment
      ? row.equipment === selectedEquipment
      : true;

    const matchFromDate = fromDate ? row.date >= fromDate : true;
    const matchToDate = toDate ? row.date <= toDate : true;

    return matchEquipment && matchFromDate && matchToDate;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // 🔹 Export to Excel (fixed)
  const exportToExcel = () => {
    const exportRows = filteredData.map((row) => ({
      Equipment: row.equipment,
      Date: formatDate(row.date),
      "Site/Area": row.site,
      "Work Details": row.workDetails,
      "In Time": row.inTime,
      "Out Time": row.outTime,
      "Total Hours": row.totalHours,
      "Hours Deducted": row.hoursDeducted,
      "Work Order No.": row.workOrder,
      "Cost Center": row.costCenter,
      WBS: row.wbs,
      "Site I/C Number": row.siteIC,
      "Change Type": row.changeType,
      "Unit Rate": row.unitRate,
      "Total Amount": row.totalAmount,
      "Customer Code": row.customerCode,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "WorkOrders");

    // ✅ Simple & works without file-saver
    XLSX.writeFile(workbook, "WorkOrders.xlsx");
  };

  return (
    <div className="card shadow rounded-4 px-4 pb-4 pt-4">
      {/* Filter Bar */}
      <div className="d-flex align-items-end gap-3 flex-wrap mb-3">
        {/* Equipment Dropdown */}
        <div>
          <label className="form-label fw-semibold">Select Equipment</label>
          <select
            className="form-select"
            value={selectedEquipment}
            onChange={(e) => setSelectedEquipment(e.target.value)}
          >
            <option value="">Select Equipment</option>
            {equipments.map((eq) => (
              <option key={eq} value={eq}>
                {eq}
              </option>
            ))}
          </select>
        </div>

        {/* From Date */}
        <div>
          <label className="form-label fw-semibold">From Date</label>
          <input
            type="date"
            className="form-control"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </div>

        {/* To Date */}
        <div>
          <label className="form-label fw-semibold">To Date</label>
          <input
            type="date"
            className="form-control"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />
        </div>

        {/* Search Button */}
        <div>
          <button
            className="btn"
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
          <thead
            className="table-light"
            style={{ position: "sticky", top: 0, zIndex: 2 }}
          >
            <tr>
              <th>Equipment</th>
              <th>Date</th>
              <th>Site/Area</th>
              <th>Work Details</th>
              <th>In Time</th>
              <th>Out Time</th>
              <th>Total Hours</th>
              <th>Hours Deducted</th>
              <th>Work Order No.</th>
              <th>Cost Center</th>
              <th>WBS</th>
              <th>Site I/C Number</th>
              <th>Change Type</th>
              <th>Unit Rate</th>
              <th>Total Amount</th>
              <th>Customer Code</th>
            </tr>
          </thead>
          <tbody>
            {currentData.length > 0 ? (
              currentData.map((row, i) => (
                <tr key={i}>
                  <td>{row.equipment}</td>
                  <td>{formatDate(row.date)}</td>
                  <td>{row.site}</td>
                  <td>{row.workDetails}</td>
                  <td>{row.inTime}</td>
                  <td>{row.outTime}</td>
                  <td>{row.totalHours}</td>
                  <td>{row.hoursDeducted}</td>
                  <td className="fw-bold text-primary">{row.workOrder}</td>
                  <td>{row.costCenter}</td>
                  <td>{row.wbs}</td>
                  <td>{row.siteIC}</td>
                  <td>{row.changeType}</td>
                  <td>{row.unitRate}</td>
                  <td>{row.totalAmount}</td>
                  <td>{row.customerCode}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={16} className="text-center text-muted">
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
          {/* Records per page */}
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
            <span className="text-dark">
              {startIndex + 1}–
              {Math.min(startIndex + itemsPerPage, filteredData.length)} of{" "}
              {filteredData.length} records
            </span>
          </div>

          {/* Page numbers */}
          <div className="d-flex align-items-center gap-1 mt-2 mt-sm-0">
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
};

export default ProtectedRoute(User);
