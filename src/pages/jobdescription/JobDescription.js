import React from "react";
import { Link, useParams } from "react-router-dom";
import "./jobdescription.css";
import { MdWork, MdLocationOn, MdAccessTime, MdCalendarToday, MdCurrencyRupee, MdVerified } from "react-icons/md";
import { useAuth } from "../../context/AuthContext";

function JobDescription() {
  const { id } = useParams();
  const { userRole } = useAuth();

  const backLink = userRole === "employer" ? "/employerdashboard" : "/workerdashboards";

  let allJobs = [];
  try {
    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    const nextJobs = JSON.parse(localStorage.getItem("nextJobs")) || [];
    allJobs = [...jobs, ...nextJobs];
  } catch (e) {
    allJobs = [];
  }

  const job = allJobs.find((item) => String(item.id) === String(id));

  if (!job) {
    return (
      <div className="job_details_page" style={{ textAlign: "center", paddingTop: "80px" }}>
        <h2>Job Not Found</h2>
        <p style={{ color: "#64748B", margin: "10px 0 20px" }}>
          The requested job might have been removed or already filled.
        </p>
        <Link to={backLink} className="back_btn">
          ← Back To Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="job_details_page">
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <Link to={backLink} className="back_link">
          ← Back To Dashboard
        </Link>

        <div className="job_card">
          <div className="job_header">
            <div className="job_icon" style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,113,188,0.1)", border: "none" }}>
              <MdWork size={40} style={{ color: "var(--primary-color, #0071BC)" }} />
            </div>

            <div>
              <h1 style={{ fontSize: "24px", color: "#1E293B", fontWeight: 800 }}>{job.title}</h1>
              <p style={{ color: "var(--accent-color, #EB6914)", fontWeight: 600 }}>{job.workType}</p>
              <p style={{ display: "flex", alignItems: "center", gap: "4px", color: "#64748B" }}>
                <MdLocationOn /> {job.location}
              </p>
            </div>
          </div>

          <hr style={{ margin: "20px 0", border: "none", borderTop: "1px solid #E2E8F0" }} />

          <div className="job_info">
            <div>
              <h4>Wage / Salary</h4>
              <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "2px", fontWeight: 700, color: "#10B981" }}>
                <MdCurrencyRupee /> {job.salary}
              </p>
            </div>

            <div>
              <h4>Experience Needed</h4>
              <p style={{ fontWeight: 600, color: "#334155" }}>{job.experience || "Not Specified"}</p>
            </div>
          </div>

          <div className="job_schedule">
            <div>
              <h4><MdCalendarToday style={{ verticalAlign: "middle" }} /> Work Date</h4>
              <p>{job.jobDate || "Flexible"}</p>
            </div>

            <div>
              <h4><MdAccessTime style={{ verticalAlign: "middle" }} /> Start Time</h4>
              <p>{job.entryTime || "09:00 AM"}</p>
            </div>

            <div>
              <h4><MdAccessTime style={{ verticalAlign: "middle" }} /> End Time</h4>
              <p>{job.exitTime || "06:00 PM"}</p>
            </div>
          </div>

          <div className="description">
            <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Job Description</h3>
            <p style={{ color: "#475569", lineHeight: 1.7 }}>
              {job.description || "No specific detailed description provided for this job opening."}
            </p>
          </div>
        </div>

        <div className="employer_card">
          <h2 style={{ fontSize: "18px", fontWeight: 700 }}>About Employer</h2>

          <div className="employer_top">
            <div className="employer_logo">
              RK
            </div>

            <div>
              <h3 style={{ fontSize: "18px", color: "#1E293B" }}>Ravi Constructions</h3>
              <p style={{ color: "#D97706", fontWeight: 600 }}>⭐ 4.6 Verified Rating</p>
            </div>
          </div>

          <div className="employer_details" style={{ color: "#64748B", fontSize: "14px" }}>
            <p><MdLocationOn style={{ verticalAlign: "middle" }} /> Bangalore, Karnataka</p>
            <p><MdVerified style={{ color: "#10B981", verticalAlign: "middle" }} /> Verified Employer Account</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobDescription;
