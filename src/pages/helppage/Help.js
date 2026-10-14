import React, { useState } from "react";
import "./help.css";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Help() {
  const { userRole } = useAuth();
  const [activeTab, setActiveTab] = useState(userRole === "employer" ? "employer" : "worker");

  const backRoute = userRole === "employer" ? "/employerdashboard" : "/workerdashboards";

  return (
    <div className="help_container">
      <div className="help_header">
        <Link to={backRoute} className="help_back_btn">
          ← Back to Dashboard
        </Link>
        <h1>Karyabandhu Help & Guide</h1>
        <p>Everything you need to know about using the Karyabandhu platform.</p>
      </div>

      <div className="help_tabs">
        <button
          className={`help_tab ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          About Karyabandhu
        </button>
        <button
          className={`help_tab ${activeTab === "worker" ? "active" : ""}`}
          onClick={() => setActiveTab("worker")}
        >
          For Workers
        </button>
        <button
          className={`help_tab ${activeTab === "employer" ? "active" : ""}`}
          onClick={() => setActiveTab("employer")}
        >
          For Employers
        </button>
      </div>

      {activeTab === "overview" && (
        <>
          <div className="help_card">
            <h2>What is Karyabandhu?</h2>
            <p>
              Karyabandhu is a community-driven digital bridge connecting skilled local workers and trusted employers. 
              Workers can discover verified daily jobs nearby, and employers can post work requirements to hire dependable hands within minutes.
            </p>
          </div>

          <div className="help_card">
            <h2>Why the Name Karyabandhu?</h2>
            <p>
              The word <strong>"Karya"</strong> means work or duty, and <strong>"Bandhu"</strong> means friend or trusted companion. 
              Karyabandhu stands for a steadfast friend that empowers daily workers and contractors with dignifying employment opportunities.
            </p>
          </div>

          <div className="help_card">
            <h2>Key Platform Benefits</h2>
            <ul>
              <li><strong>Zero Intermediary Fees:</strong> Direct connections between workers and employers.</li>
              <li><strong>Verified Profiles:</strong> Identity verification for mutual security and accountability.</li>
              <li><strong>Fair Wage Transparency:</strong> Upfront wages, working hours, and location disclosure.</li>
              <li><strong>Simplified Experience:</strong> Intuitive design accessible in regional languages on any device.</li>
            </ul>
          </div>
        </>
      )}

      {activeTab === "worker" && (
        <div className="help_card">
          <h2>How to Use Karyabandhu as a Worker</h2>
          <ol>
            <li><strong>Register Your Profile:</strong> Enter your full name, mobile number, and primary trade (e.g., Electrician, Plumber, Painter).</li>
            <li><strong>Browse Available Jobs:</strong> Go to your Worker Dashboard to see open jobs in your locality.</li>
            <li><strong>Accept Jobs:</strong> Tap "Accept" on jobs that match your skillset and timing. The employer will be notified immediately.</li>
            <li><strong>Complete Work & Get Paid:</strong> Arrive at the job location on time, complete the work, and receive your payment directly.</li>
          </ol>
        </div>
      )}

      {activeTab === "employer" && (
        <div className="help_card">
          <h2>How to Use Karyabandhu as an Employer</h2>
          <ol>
            <li><strong>Post a New Job:</strong> Tap "+ Post New Job" from your Employer Dashboard. Provide job title, daily wage, working hours, and address.</li>
            <li><strong>Review Applicants:</strong> Check notifications when nearby workers apply for your opening.</li>
            <li><strong>Hire the Best Fit:</strong> Review applicant trade, rating, and click "Hire" to confirm them.</li>
            <li><strong>Manage Hired Crew:</strong> Track all your active workers from the "Hired Workers" section.</li>
          </ol>
        </div>
      )}
    </div>
  );
}

export default Help;