import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const PrivateRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useContext(AuthContext);

  // 🔹 Show loading spinner or nothing while auth state is being fetched
  if (loading) return null; // optionally: return <Spinner />

  // 🔹 Not logged in → redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 🔹 Admin-only route
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/profile" replace />;
  }

  // 🔹 Player-only route (redirect admin away from player pages)
  if (!adminOnly && user.role === "admin") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  // 🔹 Authorized → render the child component
  return children;
};

export default PrivateRoute;
