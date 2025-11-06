import React from "react";
import { List, ListItemButton, ListItemText } from "@mui/material";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";

const UserSidebar = () => {
  const location = useLocation();
    const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <List>
      <ListItemButton
        component={RouterLink}
        to="/"
        selected={location.pathname === "/"}
      >
        <ListItemText primary="Dashboard" />
      </ListItemButton>

      <ListItemButton
        component={RouterLink}
        to="/kyc/create"
        selected={location.pathname === "/kyc/create"}
      >
        <ListItemText primary="Create KYC" />
      </ListItemButton>

      <ListItemButton
        component={RouterLink}
        to="/kyc/status"
        selected={location.pathname === "/kyc/status"}
      >
        <ListItemText primary="KYC Status" />
      </ListItemButton>

      <ListItemButton onClick={handleLogout}>
        <ListItemText primary="Logout" />
      </ListItemButton>
    </List>
  );
};

export default UserSidebar;
