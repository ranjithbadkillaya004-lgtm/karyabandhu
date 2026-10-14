import React, { useState } from "react";
import "./workerprofile.css";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

function WorkerProfile() {
  const { currentUser, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const [formData, setFormData] = useState({
    name: currentUser?.name || "Ramesh B",
    email: currentUser?.email || "ramesh@gmail.com",
    phone: currentUser?.phone || "9876543210",
    skill: currentUser?.skill || "Electrician",
    experience: currentUser?.experience || "5 Years",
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
        <Link to="/workerdashboards" className="back_link">
          ← Back to Dashboard
        </Link>
        <h1>My Profile</h1>
        <p>Manage your personal and professional information.</p>
      </div>

      {showToast && (
        <div className="save_success_toast">
          ✓ Profile updated and saved successfully!
        </div>
      )}

      <div className="profile_card">
        <div className="profile_image_wrapper">
          <FaUserCircle size={60} style={{ color: "var(--primary-color, #0071BC)" }} />
        </div>

        <div className="profile_details">
          <h2>{formData.name}</h2>
          <span className="verified_badge">✓ Verified Worker</span>
          <p>{formData.location}</p>
          <p>{formData.phone}</p>
        </div>

        <button
          className="edit_btn"
          onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
        >
          {isEditing ? "Save Changes" : "Edit Profile"}
        </button>
      </div>

      <div className="info_card">
        <h3>Personal & Professional Information</h3>

        <div className="info_row">
          <span>Full Name</span>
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
          <span>Primary Skill / Trade</span>
          {isEditing ? (
            <input
              name="skill"
              value={formData.skill}
              onChange={handleChange}
            />
          ) : (
            <p>{formData.skill}</p>
          )}
        </div>

        <div className="info_row">
          <span>Years of Experience</span>
          {isEditing ? (
            <input
              name="experience"
              value={formData.experience}
              onChange={handleChange}
            />
          ) : (
            <p>{formData.experience}</p>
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
          <span>Location</span>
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

export default WorkerProfile;