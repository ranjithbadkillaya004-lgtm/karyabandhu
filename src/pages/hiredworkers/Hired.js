import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./hired.css";
import { FaUserCheck } from "react-icons/fa";

function Hired() {
  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    try {
      const hired = JSON.parse(localStorage.getItem("hiredWorkers")) || [];
      setWorkers(hired);
    } catch (e) {
      setWorkers([]);
    }
  }, []);

  return (
    <div className="hired_workers_container">
      <Link to="/employerdashboard" className="back_btn">
        ← Back to Dashboard
      </Link>

      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 800, color: "#1E293B" }}>Hired Workers</h1>
        <p style={{ color: "#64748B", fontSize: "14px" }}>
          Workers you have confirmed for your active projects.
        </p>
      </div>

      {workers.length === 0 ? (
        <div className="no_workers" style={{ background: "#FFFFFF", padding: "40px", borderRadius: "16px", border: "1px solid #E2E8F0" }}>
          <h3 style={{ fontSize: "18px", color: "#1E293B", marginBottom: "6px" }}>No Hired Workers Yet</h3>
          <p style={{ color: "#64748B", fontSize: "14px" }}>
            Workers you accept from applications will appear here with active status.
          </p>
          <Link to="/employerdashboard" style={{ display: "inline-block", marginTop: "16px", color: "var(--primary-color, #0071BC)", fontWeight: 600 }}>
            Go to Employer Dashboard →
          </Link>
        </div>
      ) : (
        <div className="hired_workers_list">
          {workers.map((worker, index) => (
            <div className="worker_card" key={worker.id || index} style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "14px", padding: "20px" }}>
              <div className="worker_info">
                <div className="worker_image" style={{ background: "rgba(0, 113, 188, 0.1)", display: "flex", justifyContent: "center", alignItems: "center", border: "none" }}>
                  <FaUserCheck size={28} style={{ color: "var(--primary-color, #0071BC)" }} />
                </div>

                <div className="worker_details">
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#1E293B" }}>{worker.workerName}</h3>
                  <p style={{ color: "#64748B", fontSize: "13px" }}>
                    <strong>Trade:</strong> {worker.skill}
                  </p>
                  {worker.jobTitle && (
                    <p style={{ color: "#64748B", fontSize: "13px" }}>
                      <strong>Job:</strong> {worker.jobTitle}
                    </p>
                  )}
                  <p style={{ color: "#D97706", fontSize: "13px", fontWeight: 600 }}>
                    ⭐ Rating: {worker.rating || "4.8"}
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
                <span style={{ background: "#DCFCE7", color: "#15803D", padding: "4px 12px", borderRadius: "12px", fontSize: "12px", fontWeight: 600 }}>
                  Active Engagement
                </span>
                <Link to="/workerprofile">
                  <button className="view_btn" style={{ padding: "8px 16px", border: "1px solid #CBD5E1", background: "#FFFFFF", borderRadius: "8px", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}>
                    View Profile
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Hired;