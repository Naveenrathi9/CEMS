"use client";
import ProtectedRoute from "@/components/ProtectedRoute";
import Link from "next/link";
import CustomModal from "@/components/Layouts/CustomModal";
import { useState } from "react";
import { useRouter } from "next/navigation";
import ContractorDataTable from "../../components/Form/ContractorDataTable";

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
              <span className="fw-bold text-dark">
                Contractor Request Details
              </span>
            </div>
          </div>
        </div>

        <div className="pb-4">
          <div className="admin-boxContainer d1 ">
            <div className="row">
              {/* ✅ Pass handleView into DataTable */}
              <ContractorDataTable onView={handleView} />
            </div>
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
