import React from 'react';
import './profilecard.css';
import { Link } from 'react-router-dom';
import { FaUserCircle, FaStar } from "react-icons/fa";
import { useAuth } from '../../context/AuthContext';

function Profilecard({ user }) {
  const { currentUser, userRole } = useAuth();
  const displayUser = user || currentUser;

  const name = displayUser?.name || "Ramesh B";
  const skill = displayUser?.skill || (userRole === "employer" ? "Verified Employer" : "Skilled Worker");
  const rating = displayUser?.rating || "4.8";
  const profilePath = userRole === "employer" ? "/employerprofile" : "/workerprofile";

  return (
    <div className='profilecard'>
      <div className='profile_picture'>
        <FaUserCircle size={44} style={{ color: 'var(--primary-color, #0071BC)' }} />
      </div>
      <div className='details'>
        <p style={{ fontSize: '13px', color: '#64748B', fontWeight: 600 }}>Profile</p>
        <h3>{name}</h3>
        <p style={{ color: '#475569' }}>{skill}</p>
        <p style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#D97706', fontWeight: 600 }}>
          <FaStar /> {rating}
        </p>
        <Link 
          to={profilePath} 
          style={{ color: 'var(--primary-color, #0071BC)', fontWeight: 600, fontSize: '14px', marginTop: '4px' }}
        >
          View Profile →
        </Link>
      </div>
    </div>
  );
}

export default Profilecard;
