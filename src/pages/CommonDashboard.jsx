import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import jwt_decode from "jwt-decode";

const DashboardRedirect = () => {
  const navigate = useNavigate();

 useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const decoded = jwt_decode(token); 
      console.log("🚀 ~ decoded:", decoded)

      if (decoded.role == "admin") navigate("/admin/dashboard");
      else if (decoded.role == "seller") navigate("/user/dashboard");
      else navigate("/login"); 
    } catch (err) {
      console.error("Invalid token:", err);
      navigate("/login");
    }
  }, [navigate]);

  return null
};

export default DashboardRedirect;
