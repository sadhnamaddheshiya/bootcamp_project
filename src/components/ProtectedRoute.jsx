// import React from "react";
// import { Navigate } from "react-router-dom";

// const ProtectedRoute = ({ children }) => {
//   const token = sessionStorage.getItem("token");
//   if (!token) return <Navigate to="/admin/login" replace />;
//   return children;
// };

// export default ProtectedRoute;


import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { userData, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  if (!userData)
    return <Navigate to="/admin/login" replace />;

  return children;
};

export default ProtectedRoute;
