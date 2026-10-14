import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

function ProtectedRoute({ children, allowedRole }) {
  const { isLoggedIn, userRole } = useAuth();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && userRole && userRole !== allowedRole) {
    return <Navigate to={userRole === "worker" ? "/workerdashboards" : "/employerdashboard"} replace />;
  }

  return children;
}

export default ProtectedRoute;