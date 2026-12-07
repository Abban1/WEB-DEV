
import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {

  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // Check if user is logged in
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Check user role
  if (userRole !== role) {
    return <Navigate to="/" replace />;
  }

  // Allow access
  return children;
}

export default ProtectedRoute;
