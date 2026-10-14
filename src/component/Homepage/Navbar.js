import React from 'react';
import './home.css';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from '../../context/AuthContext';

function Navbar(props) {
  const navigate = useNavigate();
  const auth = useAuth();

  const isLoggedIn = props.isLoggedIn !== undefined ? props.isLoggedIn : auth.isLoggedIn;
  const userRole = props.userRole !== undefined ? props.userRole : auth.userRole;

  const handleLogout = () => {
    if (props.onLogout) {
      props.onLogout();
    } else {
      auth.logout();
    }
    navigate('/');
  };

  const currentUser = props.currentUser || auth.currentUser;
  const isEmployer = userRole === "employer";
  const roleLabel = isEmployer ? "Employer" : "Employee";
  const profileDisplayName = currentUser?.name || `${roleLabel} Profile`;

  const dashboardRoute = isEmployer ? "/employerdashboard" : "/workerdashboards";
  const profileRoute = isEmployer ? "/employerprofile" : "/workerprofile";

  return (
    <nav className='nav_container'>
      <div className='Logo'>
        <Link to="/">
          <img src='/logo/Websitelogo.svg' alt='Karyabandhu Logo' />
        </Link>
      </div>

      <div className='nav_menu'>
        <Link to="/">Home</Link>
        <a href="#about">About Us</a>
        <a href="#how-it-works">How It Works</a>
        {isLoggedIn && (
          <Link to={dashboardRoute} className="nav_link dashboard_nav_link">
            Dashboard
          </Link>
        )}
      </div>

      <div className='nav_login'>
        {isLoggedIn ? (
          <>
            <Link 
              to={profileRoute} 
              className="profile_link"
              title={`Go to ${roleLabel} Profile`}
            >
              <button className="profile_btn">
                <FaUserCircle className="profile_icon" />
                <span className="profile_name">{profileDisplayName}</span>
                <span className="profile_role_tag">{roleLabel}</span>
              </button>
            </Link>
            <button 
              className="nav_btn1 logout_nav_btn" 
              onClick={handleLogout}
              style={{ minWidth: '40px', padding: '0 12px' }}
              title="Logout"
            >
              <FaSignOutAlt />
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              <button className='nav_btn1'>Login</button>
            </Link>
            <Link to="/signup">
              <button className='nav_btn2'>Sign Up</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
