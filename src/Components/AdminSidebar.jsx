import React from "react";
import { List, ListItemButton, ListItemText } from "@mui/material";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";

function AdminSidebar() {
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
        to="/admin/sellers"
        selected={location.pathname === "/admin/sellers"}
      >
        <ListItemText primary="Sellers list" />
      </ListItemButton>

      <ListItemButton
        component={RouterLink}
        to="/admin/create-seller"
        selected={location.pathname === "/admin/create-seller"}
      >
        <ListItemText primary="Create seller" />
      </ListItemButton>

        <ListItemButton onClick={handleLogout}>
        <ListItemText primary="Logout" />
      </ListItemButton>
    </List>
  );
}

export default AdminSidebar;
