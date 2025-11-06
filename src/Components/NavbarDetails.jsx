// components/NavbarDetails.jsx
import React from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { Breadcrumbs, Typography, Link } from "@mui/material";


const PageTitle = () => {
  const location = useLocation();

  const routeTitleMap = {
    "/kyc/create": "Create KYC",
    "/kyc/status": "KYC Status",
    "/admin/create-seller": "Admin Create Seller",
    "/admin/seller-list": "Seller List",
  };

  // Default title if route not in map
  const title = routeTitleMap[location.pathname] || "Dashboard";

  return <Typography color="text.primary">{title}</Typography>;
};



const NavbarDetails = () => {
  const location = useLocation();

  return (
    <Breadcrumbs aria-label="breadcrumb">
      <Link
        component={RouterLink}
        to="/"
        underline="hover"
        color={location.pathname === "/" ? "text.primary" : "inherit"}
      >
        Home
      </Link>

      <Typography color="text.primary">
       <PageTitle/>
      </Typography>
    </Breadcrumbs>
  );
};

export default NavbarDetails;
