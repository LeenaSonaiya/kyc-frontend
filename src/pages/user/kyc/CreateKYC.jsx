import React, { useEffect, useState } from "react";
import axios from "../../../utils/api";
import { Box, Typography } from "@mui/material";
import NavbarDetails from "../../../Components/NavbarDetails";
import SellerOnboarding from "../../../Components/seller/SellerOnboarding";
import jwt_decode from "jwt-decode";

const CreateKYC = () => {
  const [userData, setUserData] = useState(null);
  console.log("🚀 ~ userData:", userData);

  useEffect(() => {
   const  token = localStorage.getItem("token");
    const user = token ? jwt_decode(token) : null;
    setUserData(user);
  }, []);

  if (!userData) return <Typography>Loading...</Typography>;

  return (
    <Box sx={{ p: 4 }}>
      <NavbarDetails />

      <SellerOnboarding userData={userData} />
    </Box>
  );
};

export default CreateKYC;
