import React from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import './sidebar.css';
import { useAuth } from '../../context/AuthContext';
import { 
  MdHome,
  MdDashboard, 
  MdPerson, 
  MdHelpOutline, 
  MdLogout, 
  MdPostAdd, 
  MdPeople 
} from "react-icons/md";

function Sidebar({ onlogout }) {
  const navigate = useNavigate();
  const { userRole, logout } = useAuth();

  const handleLogout = () => {
    if (onlogout) {
      onlogout();
    } else {
      logout();
      navigate('/');
    }
  };

  const isWorker = userRole === "worker";

  return (
    <aside className='main_container2'>
      <div className='logo'>
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          Karya<span>bandhu</span>
        </Link>
      </div>

      <nav className='menu'>
        <NavLink 
          to="/" 
          end
          className={({ isActive }) => `menu_link ${isActive ? 'active' : ''}`}
        >
          <MdHome size={20} />
          <span>Home</span>
        </NavLink>

        <NavLink 
          to={isWorker ? "/workerdashboards" : "/employerdashboard"} 
          className={({ isActive }) => `menu_link ${isActive ? 'active' : ''}`}
        >
          <MdDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        {!isWorker && (
          <NavLink 
            to="/postjob" 
            className={({ isActive }) => `menu_link ${isActive ? 'active' : ''}`}
          >
            <MdPostAdd size={20} />
            <span>Post Job</span>
          </NavLink>
        )}

        {!isWorker && (
          <NavLink 
            to="/hiredworkers" 
            className={({ isActive }) => `menu_link ${isActive ? 'active' : ''}`}
          >
            <MdPeople size={20} />
            <span>Hired Workers</span>
          </NavLink>
        )}

        <NavLink 
          to={isWorker ? "/workerprofile" : "/employerprofile"} 
          className={({ isActive }) => `menu_link ${isActive ? 'active' : ''}`}
        >
          <MdPerson size={20} />
          <span>Profile</span>
        </NavLink>

        <NavLink 
          to="/help" 
          className={({ isActive }) => `menu_link ${isActive ? 'active' : ''}`}
        >
          <MdHelpOutline size={20} />
          <span>Help</span>
        </NavLink>

        <hr className='menu_divider' />

        <button
          className='logout_btn'
          onClick={handleLogout}
        >
          <MdLogout size={20} />
          <span>Logout</span>
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;
