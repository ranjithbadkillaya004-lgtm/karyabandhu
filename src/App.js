import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './ProtectedRoute';

import Signup from './pages/signups/Signup';
import Login from './pages/logins/Login';

import Workerdashboards from './pages/dashboards/Workerdashboards';
import Employerdashboard from './pages/dashboards/Employerdashboard';

import EmployerProfile from './pages/profile/Employerprofile';
import WorkerProfile from './pages/profile/Workerprofile';

import PostJob from './pages/postjob/Postjob';
import JobDetails from './pages/jobdescription/JobDescription';

import Help from './pages/helppage/Help';
import Hired from './pages/hiredworkers/Hired';
import Emphelppage from './pages/helppage/Emphelppage';

import Home from './pages/Home';

function AppContent() {
  const { isLoggedIn, userRole, logout } = useAuth();

  return (
    <div className="app-root">
      <Routes>
        {/* PUBLIC HOME */}
        <Route
          path="/"
          element={
            <Home
              isLoggedIn={isLoggedIn}
              userRole={userRole}
              onLogout={logout}
            />
          }
        />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* WORKER DASHBOARDS (supports both case conventions) */}
        <Route
          path="/workerdashboards"
          element={
            <ProtectedRoute allowedRole="worker">
              <Workerdashboards />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Workerdashboards"
          element={<Navigate to="/workerdashboards" replace />}
        />

        {/* EMPLOYER DASHBOARDS (supports both case conventions) */}
        <Route
          path="/employerdashboard"
          element={
            <ProtectedRoute allowedRole="employer">
              <Employerdashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Employerdashboard"
          element={<Navigate to="/employerdashboard" replace />}
        />

        {/* PROFILES */}
        <Route
          path="/workerprofile"
          element={
            <ProtectedRoute allowedRole="worker">
              <WorkerProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WorkerProfile"
          element={<Navigate to="/workerprofile" replace />}
        />

        <Route
          path="/employerprofile"
          element={
            <ProtectedRoute allowedRole="employer">
              <EmployerProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Employerprofile"
          element={<Navigate to="/employerprofile" replace />}
        />

        {/* JOB MANAGEMENT (EMPLOYER) */}
        <Route
          path="/postjob"
          element={
            <ProtectedRoute allowedRole="employer">
              <PostJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/editjob/:id"
          element={
            <ProtectedRoute allowedRole="employer">
              <PostJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hiredworkers"
          element={
            <ProtectedRoute allowedRole="employer">
              <Hired />
            </ProtectedRoute>
          }
        />

        {/* JOB DETAILS (OPEN TO AUTHENTICATED USERS) */}
        <Route
          path="/jobdetails/:id"
          element={
            <ProtectedRoute>
              <JobDetails />
            </ProtectedRoute>
          }
        />

        {/* HELP & DOCUMENTATION */}
        <Route path="/help" element={<Help />} />
        <Route path="/emphelp" element={<Emphelppage />} />

        {/* FALLBACK REDIRECT */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;