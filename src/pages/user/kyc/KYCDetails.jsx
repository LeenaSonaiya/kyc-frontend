import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
} from "@mui/material";
import axios from "../../../utils/api";
import NavbarDetails from "../../../Components/NavbarDetails";
import { useNavigate } from "react-router-dom";

const KYCDetails = () => {
  const [kycData, setKycData] = useState(null);
  console.log("~ kycData:", kycData);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("/kyc/getUsersKYC")
      .then((res) => {
        console.log("🚀 ~ setKycData:", res)
        return setKycData(res.data[0]);
      })
      .catch((err) => console.error(err));
  }, []);

  if (!kycData) return <Typography>Loading...</Typography>;
   const fieldsToShow = ["full_name", "email_or_phone", "storeName", "panCardNumber", "typeOfCompany", "businessType"];

  return (
    <Box sx={{ p: 4 }}>
      <NavbarDetails />
    

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Field</TableCell>
            <TableCell>Value</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {fieldsToShow.map((field) => (
            <TableRow key={field}>
              <TableCell>{field === "full_name" ? "Name" : field === "email_or_phone" ? "Email" : field}</TableCell>
              <TableCell>{kycData[field] || "-"}</TableCell>
            </TableRow>
          ))}
          <TableRow>
            <TableCell>Status</TableCell>
            <TableCell>{kycData.status}</TableCell>
          </TableRow>
        </TableBody>
      </Table>

      {kycData.status === "Rejected" && (
        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={() => navigate("/kyc/create")}
        >
          Edit KYC
        </Button>
      )}
    </Box>
  );
};

export default KYCDetails;