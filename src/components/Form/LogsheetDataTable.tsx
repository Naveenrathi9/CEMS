"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useState } from "react";
import CustomModal from "../Layouts/CustomModal";

const User = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // 🔹 Helper to format date yyyy-mm-dd → dd-mm-yyyy
  const formatDate = (d: string) => {
    const [y, m, day] = d.split("-");
    return `${day}-${m}-${y}`;
  };

  // 🔹 Mock Data
  const data = Array.from({ length: 53 }, (_, i) => {
    const date = `2025-08-${String((i % 30) + 1).padStart(2, "0")}`;

    return {
      equipment: ["Crane", "Bulldozer", "Excavator", "Truck", "Loader"][i % 5],
      date,
      site: ["Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad"][i % 5],
      workDetails: [
        "Foundation Work",
        "Welding",
        "Excavation",
        "Transport",
        "Assembly",
      ][i % 5],
      inTime: `${(8 + (i % 6)).toString().padStart(2, "0")}:${
        i % 2 === 0 ? "00" : "30"
      }`,
      outTime: `${(14 + (i % 6)).toString().padStart(2, "0")}:${
        i % 2 === 0 ? "00" : "30"
      }`,
      totalHours: 6 + (i % 4),
      hoursDeducted: i % 3,
      workOrder: `WON-${1000 + i}`,
      costCenter: `CC-${200 + i}`,
      wbs: `WBS-${300 + i}`,
      siteIC: `IC-${400 + i}`,
      changeType: i % 2 === 0 ? "Addition" : "Deduction",
      unitRate: 400 + (i % 5) * 100,
      totalAmount: (6 + (i % 4) - (i % 3)) * (400 + (i % 5) * 100),
      customerCode: `CUST-${500 + i}`,
    };
  });

  // 🔹 Pagination
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = data.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // 🔹 Download CSV
  const downloadCSV = () => {
    const headers = [
      "Equipment",
      "Date",
      "Site/Area",
      "Work Details",
      "In Time",
      "Out Time",
      "Total Hours",
      "Hours Deducted",
      "Work Order No.",
      "Cost Center",
      "WBS",
      "Site I/C Number",
      "Change Type",
      "Unit Rate",
      "Total Amount",
      "Customer Code",
    ];

    const rows = data.map((row) => [
      row.equipment,
      formatDate(row.date),
      row.site,
      row.workDetails,
      row.inTime,
      row.outTime,
      row.totalHours,
      row.hoursDeducted,
      row.workOrder,
      row.costCenter,
      row.wbs,
      row.siteIC,
      row.changeType,
      row.unitRate,
      row.totalAmount,
      row.customerCode,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((e) => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "logsheet_report.csv";
    link.click();
  };

  return (
    <div className="card shadow rounded-4 px-4 pb-4 pt-4">
      {/* 🔹 Header: Logsheet + Buttons */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h6 className="m-0">
          <strong>Logsheet:</strong> Details
        </h6>

        <div className="d-flex gap-2">
          {/* Download Button */}
          <button
            className="iconBtn blue v2 withborderBT"
            style={{ padding: "5px 12px", backgroundColor: "#436089ff" }}
            onClick={downloadCSV}
          >
            <span>Download Report</span>
            <img
              width="15"
              height="15"
              alt="icon"
              className="img-fluid u-image"
              src="/images/svg/file.svg"
            />
          </button>

          {/* Create New Logsheet Button */}
          <button
            className="iconBtn green v2 withborderBT"
            style={{ padding: "5px 12px" }}
            onClick={() => setIsOpen(true)}
          >
            <span>Create New Logsheet</span>
            <img
              width="15"
              height="15"
              alt="icon"
              className="img-fluid u-image"
              src="/images/svg/draft-icon.svg"
            />
          </button>
        </div>
      </div>

      {/* 🔹 Table */}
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

      {/* 🔹 Pagination */}
      {data.length > 0 && (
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
              {Math.min(startIndex + itemsPerPage, data.length)} of{" "}
              {data.length} records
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

      {/* View modal */}
      <CustomModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Create New Logsheet"
      >
        <>
          <div className="filters">
            <div className="row form_grider d1 g-3">
              {/* Equipment Dropdown */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">Equipment</label>
                <select className="form-control">
                  <option value="">Select Equipment</option>
                  <option value="crane">Crane</option>
                  <option value="excavator">Excavator</option>
                  <option value="truck">Truck</option>
                </select>
              </div>

              {/* Date & In Time */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">Date & In Time</label>
                <input type="datetime-local" className="form-control" />
              </div>

              {/* Date & Out Time */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">Date & Out Time</label>
                <input type="datetime-local" className="form-control" />
              </div>

              {/* Site/Area */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">Site/Area</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Site/Area"
                />
              </div>

              {/* Work Details */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">Work Details</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Work Details"
                />
              </div>

              {/* Total Hours Available */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">
                  Total Hours Available
                </label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Total Hours"
                />
              </div>

              {/* Hours Deducted */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">Hours Deducted</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Hours Deducted"
                />
              </div>

              {/* Work Order Number */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">Work Order Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Work Order No."
                />
              </div>

              {/* Cost Center */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">Cost Center</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Cost Center"
                />
              </div>

              {/* WBS */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">WBS</label>
                <input type="text" className="form-control" placeholder="WBS" />
              </div>

              {/* Site I/C Number */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">Site I/C Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Site I/C"
                />
              </div>

              {/* Change Type */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">Change Type</label>
                <select className="form-control">
                  <option value="">Select</option>
                  <option value="Addition">Addition</option>
                  <option value="Deduction">Deduction</option>
                </select>
              </div>

              {/* Unit Rate */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">Unit Rate</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Unit Rate"
                />
              </div>

              {/* Total Amount */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">Total Amount</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Total Amount"
                />
              </div>

              {/* Customer Code */}
              <div className="col-12 col-md-3">
                <label className="font-semibold mb-1">Customer Code</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Customer Code"
                />
              </div>
            </div>

            {/* Footer buttons */}
            <div className="row mt-3">
              <div className="col-12">
                <div className="btnWrapper">
                  <button className="btnNoicon red">Cancel</button>
                  <button className="btnNoicon green">Submit</button>
                </div>
              </div>
            </div>
          </div>
        </>
      </CustomModal>
    </div>
  );
};

export default ProtectedRoute(User);
