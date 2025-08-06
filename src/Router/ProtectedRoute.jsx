import React from "react";
import { Navigate } from "react-router-dom";

import { useGetUserQuery } from "../features/auth/authApi";
const ProtectedRoute = ({ children }) => {
  const { data: user, isLoading } = useGetUserQuery();

  if (isLoading) {
    return <div className="text-center text-white py-10">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  return children;
};

export default ProtectedRoute;
