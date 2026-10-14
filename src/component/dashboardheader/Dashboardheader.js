import React from 'react';
import './dashboardheader.css';
import { FaMapMarkerAlt, FaUserCircle } from "react-icons/fa";
import { useAuth } from '../../context/AuthContext';

function Dashboardheader({ location: propLocation, name: propName }) {
  const { currentUser, userRole } = useAuth();

  const displayName = propName || currentUser?.name || (userRole === 'employer' ? "Employer" : "Worker");
  const displayLocation = propLocation || currentUser?.location || "Bangalore, Karnataka";

  return (
    <header className='dashboard_header'>
      <div className='location'>
        <FaMapMarkerAlt style={{ color: 'var(--accent-color, #EB6914)', marginRight: '8px' }} />
        <p>{displayLocation}</p>
      </div>
      <div className='profile'>
        <FaUserCircle style={{ color: 'var(--primary-color, #0071BC)', marginRight: '8px', fontSize: '20px' }} />
        <span>{displayName}</span>
      </div>
    </header>
  );
}

export default Dashboardheader;
