"use client";
import ProtectedRoute from "@/components/ProtectedRoute";
import Link from "next/link";
import CustomModal from "@/components/Layouts/CustomModal";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DataTable from "../../../components/Form/DataTable";

const options = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "angular", label: "Angular" },
];

const User = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedRow, setSelectedRow] = useState<any>(null); // ✅ Store row details
  const router = useRouter();

  const handleExportExcel = () => {
    // trigger Excel export logic here
  };

  // ✅ This will be called when View button clicked
  const handleView = (rowData: any) => {
    setSelectedRow(rowData);
    setIsOpen(true);
  };

  return (
    <>
      <div className="container-fluid">
        <div className="admin-boxContainer d3">
          <div className="adminAction">
            <Link href="#" className="adminAction__title">
              <span className="icon">
                <img
                  width="15"
                  height="15"
                  alt="icon"
                  src="/images/svg/arrow-left-grey.svg"
                  className="img-fluid u-image"
                />
              </span>
              CMD Dashboard
            </Link>
          </div>
        </div>

        <div className="d2">
          {/* Counter Cards */}
          <div className="row g-3">
            {[
              {
                title: "Total Request",
                count: 10,
                color: "#476182",
                img: "/images/svg/profile-user.svg",
              },
              {
                title: "Approved",
                count: 25,
                color: "#476182",
                img: "/images/svg/checkmark.svg",
              },
              {
                title: "Rejected",
                count: 5,
                color: "#476182",
                img: "/images/svg/cross-button.svg",
              },
              {
                title: "In Process",
                count: 8,
                color: "#456182",
                img: "/images/svg/process.svg",
              },
            ].map((item, index) => (
              <div key={index} className="col-md-3 col-sm-6">
                <div
                  className="card text-white shadow animated-card"
                  style={{
                    backgroundColor: item.color,
                    borderRadius: "10px",
                    padding: "20px",
                  }}
                >
                  <div className="card-body text-center">
                    <img
                      src={item.img}
                      alt={item.title}
                      style={{
                        width: "40px",
                        height: "40px",
                        marginBottom: "10px",
                      }}
                    />
                    <h5
                      className="card-title mb-2"
                      style={{ fontSize: "18px" }}
                    >
                      {item.title}
                    </h5>
                    <p
                      className="card-text"
                      style={{ fontSize: "24px", fontWeight: "bold" }}
                    >
                      {item.count}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="container-fluid mt-4">
          <div className="row p-0">
            <DataTable onView={handleView} />
          </div>
        </div>
      </div>

      {/* ✅ Modal for View Details */}
      <CustomModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="View Request Details"
      >
        {selectedRow ? (
          <div className="table-responsive">
            <table className="table table-bordered align-middle text-start">
              <tbody>
                {Object.keys(selectedRow).map((key) => (
                  <tr key={key}>
                    <th style={{ minWidth: "150px", background: "#f8f9fa" }}>
                      {key}
                    </th>
                    <td>{selectedRow[key]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No data found</p>
        )}
      </CustomModal>
    </>
  );
};

export default ProtectedRoute(User);
