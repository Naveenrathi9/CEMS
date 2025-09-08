"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import CustomModal from "../Layouts/CustomModal";

const User = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // Filter state
  const [selectedEquipment, setSelectedEquipment] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Different sample values to cycle through
  const jobs = ["Break Down", "Maintenance", "Inspection", "Testing"];
  const equipments = [
    "Crawler Crane",
    "Hydraulic Crane",
    "Tower Crane",
    "Mobile Crane",
  ];
  const lengths = ["12m", "15m", "20m", "30m"];
  const capacities = ["50 Ton", "77.9 Ton", "100 Ton", "150 Ton"];
  const descs = ["Excavation", "Welding", "Lifting", "Transportation"];
  const weights = ["500kg", "1 Ton", "2 Ton", "5 Ton"];
  const statuses = [
    "Approved",
    "Pending",
    "In Progress",
    "Completed",
    "Rejected",
  ];
  const availabilities = ["Approved", "Not Approved"];

  // Example data (simulate rows)
  const data = Array.from({ length: 303 }, (_, i) => ({
    id: `JSPL${1000 + i}`,
    job: jobs[i % jobs.length],
    equipment: equipments[i % equipments.length],
    length: lengths[i % lengths.length],
    capacity: capacities[i % capacities.length],
    location: i % 2 === 0 ? "Angul" : "Raipur",
    desc: descs[i % descs.length],
    weight: weights[i % weights.length],
    startDate: `2023-10-${String((i % 28) + 1).padStart(2, "0")}`,
    endDate: `2023-11-${String((i % 28) + 1).padStart(2, "0")}`,
    availability: availabilities[i % availabilities.length],
    status: statuses[i % statuses.length],
    action: "View",
  }));

  // Apply filters
  const filteredData = data.filter((row) => {
    const matchEquipment = selectedEquipment
      ? row.equipment === selectedEquipment
      : true;
    const matchFromDate = fromDate ? row.startDate >= fromDate : true;
    const matchToDate = toDate ? row.endDate <= toDate : true;

    return matchEquipment && matchFromDate && matchToDate;
  });

  // Pagination on filtered results
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // Export to Excel
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "WorkOrders");
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });
    saveAs(blob, "work_orders.xlsx");
  };

  const Table = ({ rows }: { rows: any[] }) => (
    <div>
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
              <th>W.O</th>
              <th>Configuration</th>
              <th>Equipment</th>
              <th>Length</th>
              <th>Capacity</th>
              <th>Work Location</th>
              <th>Job Description</th>
              <th>Weight Material</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Availability</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.length > 0 ? (
              rows.map((row, i) => (
                <tr key={i}>
                  <td className="fw-bold text-primary">{row.id}</td>
                  <td>{row.job}</td>
                  <td>{row.equipment}</td>
                  <td>{row.length}</td>
                  <td>{row.capacity}</td>
                  <td>{row.location}</td>
                  <td>{row.desc}</td>
                  <td>{row.weight}</td>
                  <td>{row.startDate}</td>
                  <td>{row.endDate}</td>

                  {/* Availability */}
                  <td>
                    {row.availability === "Approved" ? (
                      <span className="badge bg-success px-2 py-1">
                        Available
                      </span>
                    ) : (
                      <span className="badge bg-secondary px-2 py-1">
                        Not Available
                      </span>
                    )}
                  </td>

                  {/* Status */}
                  <td>
                    {row.status === "Approved" && (
                      <span className="badge bg-success px-2 py-1">
                        Approved
                      </span>
                    )}
                    {row.status === "Pending" && (
                      <span className="badge bg-warning text-dark px-2 py-1">
                        Pending
                      </span>
                    )}
                    {row.status === "In Progress" && (
                      <span className="badge bg-info text-dark px-2 py-1">
                        In Progress
                      </span>
                    )}
                    {row.status === "Completed" && (
                      <span className="badge bg-primary px-2 py-1">
                        Completed
                      </span>
                    )}
                    {row.status === "Rejected" && (
                      <span className="badge bg-danger px-2 py-1">
                        Rejected
                      </span>
                    )}
                  </td>

                  <td style={{ minWidth: "85px" }}>
                    <button
                      className="btn btn-sm bg-custom-success"
                      style={{ padding: "5px 12px" }}
                      onClick={() => setIsOpen(true)}
                    >
                      <span>View</span>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={13} className="text-center text-muted">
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

  return (
    <div className="card shadow rounded-4 px-4 pb-4 pt-4">
      {/* Filters */}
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

      <Table rows={currentData} />

      {/* View modal */}
      <CustomModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Work Order Details"
      >
        <>
          <div className="filters">
            <div className="row form_grider d1">
              <div className="col-12 col-md-3 col-lg-3">
                <p className="font-semibold mb-1">W.O</p>
                <p className="text-gray-700">JSPL1000</p>
              </div>

              <div className="col-12 col-md-3 col-lg-3">
                <p className="font-semibold mb-1">Configuration</p>
                <p className="text-gray-700">Break Down</p>
              </div>

              <div className="col-12 col-md-3 col-lg-3">
                <p className="font-semibold mb-1">Equipment</p>
                <p className="text-gray-700">Crawler Crane</p>
              </div>

              <div className="col-12 col-md-3 col-lg-3">
                <p className="font-semibold mb-1">Length</p>
                <p className="text-gray-700">12m</p>
              </div>

              <div className="col-12 col-md-3 col-lg-3">
                <p className="font-semibold mb-1">Capacity</p>
                <p className="text-gray-700">50 Ton</p>
              </div>

              <div className="col-12 col-md-3 col-lg-3">
                <p className="font-semibold mb-1">Work Location</p>
                <p className="text-gray-700">Angul</p>
              </div>

              <div className="col-12 col-md-3 col-lg-3">
                <p className="font-semibold mb-1">Job Description</p>
                <p className="text-gray-700">Excavation</p>
              </div>

              <div className="col-12 col-md-3 col-lg-3">
                <p className="font-semibold mb-1">Weight Material</p>
                <p className="text-gray-700">500kg</p>
              </div>

              <div className="col-12 col-md-3 col-lg-3">
                <p className="font-semibold mb-1">Start Date</p>
                <p className="text-gray-700">2023-10-01</p>
              </div>

              <div className="col-12 col-md-3 col-lg-3">
                <p className="font-semibold mb-1">End Date</p>
                <p className="text-gray-700">2023-11-01</p>
              </div>

              <div className="col-12 col-md-3 col-lg-3">
                <p className="font-semibold mb-1">Availability</p>
                <p className="text-gray-700">Available</p>
              </div>

              <div className="col-12 col-md-3 col-lg-3">
                <p className="font-semibold mb-1">Status</p>
                <p className="text-gray-700">Approved</p>
              </div>
              <hr />
            </div>

            <div className="row form_grider d1 p-0">
              {/* Start Date */}
              <div className="col-12 col-md-4">
                <label className="block font-semibold mb-1">
                  Start Date & Time
                </label>
                <input type="datetime-local" className="form-control" />
              </div>

              {/* End Date */}
              <div className="col-12 col-md-4">
                <label className="block font-semibold mb-1">
                  End Date & Time
                </label>
                <input type="datetime-local" className="form-control" />
              </div>

              {/* Equipment Dropdown */}
              <div className="col-12 col-md-4">
                <label className="block font-semibold mb-1">Equipment</label>
                <select className="form-control">
                  <option value="">Select Equipment</option>
                  <option value="crane">Crane</option>
                  <option value="excavator">Excavator</option>
                  <option value="truck">Truck</option>
                </select>
              </div>

              {/* Remarks */}
              <div className="col-12">
                <label className="block font-semibold mb-1">Remarks</label>
                <textarea
                  className="form-control"
                  placeholder="Enter any remarks here..."
                />
              </div>
            </div>

            {/* Footer buttons same */}
            <div className="row mt-3">
              <div className="col-12">
                <div className="btnWrapper">
                  <button className="btnNoicon red">Reject</button>
                  <button className="btnNoicon green">Assign</button>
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
