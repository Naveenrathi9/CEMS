"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Link from "next/link";
import { useState } from "react";

const User = () => {
  const [activeTab, setActiveTab] = useState("approved");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25); // default 25 rows per page

  // Example data (simulate more rows)
  const approvedData = Array.from({ length: 303 }, (_, i) => ({
    id: `JSPL${1000 + i}`,
    job: "Break Down",
    equipment: "Crawler Crane",
    length: "12m",
    capacity: "77.9 Ton",
    location: "Angul",
    desc: "Excavation",
    weight: "500kg",
    startDate: "2023-10-01",
    endDate: "2023-10-05",
    status: "Approved",
    approvedBy: "Manager A",
    approvedDate: "2023-09-25",
  }));

  const rejectedData = [
    {
      id: "JSPL0003",
      job: "Maintenance",
      equipment: "Manlift",
      length: "20m",
      capacity: "40 Ton",
      location: "Delhi",
      desc: "Repair",
      weight: "500kg",
      startDate: "2023-10-01",
      endDate: "2023-10-05",
      status: "Rejected",
      approvedBy: "Manager A",
      approvedDate: "2023-09-25",
    },
  ];

  const inProcessData = [
    {
      id: "JSPL0004",
      job: "Inspection",
      equipment: "Pick & Carry",
      length: "10m",
      capacity: "25 Ton",
      location: "Mumbai",
      desc: "Survey",
      weight: "500kg",
      startDate: "2023-10-01",
      endDate: "2023-10-05",
      status: "In Process",
      approvedBy: "Manager A",
      approvedDate: "2023-09-25",
    },
  ];

  const getData = () => {
    if (activeTab === "approved") return approvedData;
    if (activeTab === "rejected") return rejectedData;
    if (activeTab === "inprocess") return inProcessData;
    return [];
  };

  const data = getData();
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = data.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const Table = ({ rows }: { rows: any[] }) => (
    <>
      <div
        className="table-responsive mt-0"
        style={{
          maxHeight: "400px", // set your fixed height
          overflowY: "auto",
        }}
      >
        <table className="table table-bordered align-middle text-start">
          <thead
            className="table-light"
            style={{ position: "sticky", top: 0, zIndex: 2 }}
          >
            <tr>
              <th>W.O/WBS</th>
              <th>Nature of Job</th>
              <th>Equipment</th>
              <th>Length</th>
              <th>Capacity</th>
              <th>Work Location</th>
              <th>Job Description</th>
              <th>Weight Material</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Approved By</th>
              <th>Approved Date</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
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
                <td>
                  {row.status === "Approved" && (
                    <span className="badge bg-success px-2 py-1">Approved</span>
                  )}
                  {row.status === "Rejected" && (
                    <span className="badge bg-danger px-2 py-1">Rejected</span>
                  )}
                  {row.status === "In Process" && (
                    <span className="badge bg-custom-warning text-dark px-2 py-1">
                      In Process
                    </span>
                  )}
                </td>
                <td>{row.approvedBy}</td>
                <td>{row.approvedDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination controls */}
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
                setCurrentPage(1); // reset page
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
              // show first, last, current ±2
              if (
                page === 1 ||
                page === totalPages ||
                (page >= currentPage - 2 && page <= currentPage + 2)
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
                (page === currentPage - 3 && page > 1) ||
                (page === currentPage + 3 && page < totalPages)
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
    </>
  );

  return (
    <div className="container-fluid">
      {/* Breadcrumb */}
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
            <Link href="/dashboard" className="text-primary fw-semibold">
              Dashboard
            </Link>
            <span className="mx-1">/</span>
            <span className="fw-bold text-dark">Request View Details</span>
          </div>
        </div>
      </div>

      {/* Card */}
      <div className="card shadow rounded-4 px-4 pb-4">
        {/* Tabs */}
        <div className="d-flex gap-2 mt-4">
          <button
            className={`btn ${
              activeTab === "approved"
                ? "bg-custom-success text-white"
                : "btn-secondary"
            }`}
            onClick={() => {
              setActiveTab("approved");
              setCurrentPage(1);
            }}
          >
            Approved
          </button>
          <button
            className={`btn ${
              activeTab === "rejected"
                ? "btn-danger text-white"
                : "btn-secondary"
            }`}
            onClick={() => {
              setActiveTab("rejected");
              setCurrentPage(1);
            }}
          >
            Rejected
          </button>
          <button
            className={`btn ${
              activeTab === "inprocess"
                ? "bg-custom-warning text-white"
                : "btn-secondary"
            }`}
            onClick={() => {
              setActiveTab("inprocess");
              setCurrentPage(1);
            }}
          >
            In Process
          </button>
        </div>

        {/* Tab Content */}
        <div className="form mt-4">
          <Table rows={currentData} />
        </div>
      </div>
    </div>
  );
};

export default ProtectedRoute(User);
