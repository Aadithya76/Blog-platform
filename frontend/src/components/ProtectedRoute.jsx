import React from "react";
import { Navigate } from "react-router-dom";

import { useAuth } from "../hooks/useAuth.js";

/**
 * Guard routes that require authentication.
 * @param {{ children: React.ReactNode }} props Protected route props.
 * @returns {JSX.Element} Protected route element.
 */
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
