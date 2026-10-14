import React, { useState } from "react";
import "./employerprofile.css";
import { Link } from "react-router-dom";
import { FaBuilding } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

function EmployerProfile() {
  const { currentUser, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const [formData, setFormData] = useState({
    name: currentUser?.name || "Ravi Kumar",
    company: currentUser?.company || "Ravi Constructions",
    phone: currentUser?.phone || "9876543210",
    email: currentUser?.email || "ravi@gmail.com",
    location: currentUser?.location || "HSR Layout, Bangalore"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    updateProfile(formData);
    setIsEditing(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="profile_container">
      <div className="profile_header">
        <Link to="/employerdashboard" className="back_link">
          ← Back to Dashboard
        </Link>
        <h1>Employer Profile</h1>
        <p>Manage your company details and hiring credentials.</p>
      </div>

      {showToast && (
        <div className="save_success_toast">
          ✓ Profile updated and saved successfully!
        </div>
      )}

      <div className="profile_card">
        <div className="profile_image_wrapper">
          <FaBuilding size={48} style={{ color: "var(--primary-color, #0071BC)" }} />
        </div>

        <div className="profile_details">
          <h2>{formData.name}</h2>
          <span className="verified_badge">✓ Verified Employer</span>
          <p>{formData.company}</p>
          <p>{formData.location}</p>
        </div>

        <button
          className="edit_btn"
          onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
        >
          {isEditing ? "Save Changes" : "Edit Profile"}
        </button>
      </div>

      <div className="info_card">
        <h3>Company & Contact Information</h3>

        <div className="info_row">
          <span>Contact Person Name</span>
          {isEditing ? (
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          ) : (
            <p>{formData.name}</p>
          )}
        </div>

        <div className="info_row">
          <span>Company / Business Name</span>
          {isEditing ? (
            <input
              name="company"
              value={formData.company}
              onChange={handleChange}
            />
          ) : (
            <p>{formData.company}</p>
          )}
        </div>

        <div className="info_row">
          <span>Phone Number</span>
          {isEditing ? (
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          ) : (
            <p>{formData.phone}</p>
          )}
        </div>

        <div className="info_row">
          <span>Email Address</span>
          {isEditing ? (
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          ) : (
            <p>{formData.email}</p>
          )}
        </div>

        <div className="info_row">
          <span>Office / Operating Location</span>
          {isEditing ? (
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
            />
          ) : (
            <p>{formData.location}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default EmployerProfile;