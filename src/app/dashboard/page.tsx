"use client";
import ProtectedRoute from "@/components/ProtectedRoute";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { APP_URL } from "@/config/constant";
import { link } from "fs";

const Dashboard = () => {
  const imageCards = [
    {
      title: "Crawler Crane",
      image: "/images/cards/CrawlerCrane.jpg",
      link: APP_URL.CRANE,
    },
    {
      title: "Tyre Mounted Crane",
      image: "/images/cards/TyreMountedCrane.jpg",
      link: APP_URL.MOUNTEDCRANE,
    },
    {
      title: "Pick & Carry",
      image: "/images/cards/Pick&Carry.jpg",
      link: APP_URL.PICKCARRY,
    },
    {
      title: "Manlift",
      image: "/images/cards/Manlift.jpg",
      link: APP_URL.MANLIFT,
    },
    {
      title: "Civil Construction Equipment",
      image: "/images/cards/CivilConstructionEquipment.jpg",
      link: APP_URL.JCB,
    },
  ];

  return (
    <>
      <style jsx>{`
        .btn-guide {
          width: 100%;
          padding: 8px 12px;
          border: none;
          border-radius: 4px;
          font-weight: 500;
          transition: background-color 0.3s ease;
          color: white;
          background-color: #6c757d;
        }
        .btn-guide:hover {
          background-color: #5a6268;
        }
        .btn-request {
          background-color: #50b847;
          color: white;
          width: 100%;
          padding: 8px 12px;
          border: none;
          border-radius: 4px;
          font-weight: 500;
          transition: background-color 0.3s ease;
        }
        .btn-request:hover {
          background-color: #3fa63a;
        }
      `}</style>

      <div className="admin-login">
        <div className="row">
          <div className="col-md-12 mb-4">
            <div className="page_title">
              <h4>Dashboard</h4>
            </div>
          </div>
        </div>

        {/* Image Cards */}
        <div className="row">
          {imageCards.map((card, index) => (
            <div key={index} className="col-md-3 mb-4">
              <div
                className="admin-boxContainer d1 imageCard animated-card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  height: "100%",
                  paddingBottom: "16px",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                  borderRadius: "8px",
                  backgroundColor: "white",
                }}
              >
                <div>
                  <div style={{ overflow: "hidden", borderRadius: "8px" }}>
                    <Image
                      src={card.image}
                      alt={card.title}
                      width={500}
                      height={300}
                      style={{
                        width: "100%",
                        height: "auto",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: "12px",
                      fontWeight: "bold",
                      textAlign: "center",
                      fontSize: "18px",
                    }}
                  >
                    {card.title}
                  </div>
                </div>

                {/* Buttons */}
                <div
                  className="d-flex flex-column gap-2 mt-3"
                  style={{ padding: "0 12px" }}
                >
                  <Link
                    href={card.link}
                    className="btn w-100"
                    style={{
                      backgroundColor: "#50b847",

                      display: "inline-block",
                    }}
                  >
                    Fill The Request Form
                  </Link>
                  <button className="btn-                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               guide">Manual Guide</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ProtectedRoute(Dashboard);
