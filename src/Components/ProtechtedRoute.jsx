import React from "react";
import { Navigate } from "react-router-dom";
import jwt_decode from "jwt-decode";

const ProtectedRoute = ({ children, role }) => {
  console.log("🚀 ~ role:", role)
  const token = localStorage.getItem("token");
  const user = token ? jwt_decode(token) :null;
  console.log("🚀 ~ user:", user)

  if (!token) {
    console.log("if")
    return <Navigate to="/login" replace />;
  } else {
    if (role && user?.role !== role) {
      console.log("else")
      return <Navigate to="/" replace />;
    }
    console.log("out else")
    return children;
  }
};

export default ProtectedRoute;
