import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import UserSidebar from "../../Components/UserSidebar";
import NavbarDetails from "../../Components/NavbarDetails";
import AdminSidebar from "../../Components/AdminSidebar";

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar */}
      <Box
        sx={{
          width: 240,
          borderRight: "1px solid #ddd",
          minHeight: "100vh",
          p: 2,
        }}
      >
        <AdminSidebar />
      </Box>

      <Box sx={{ flex: 1, p: 4 }}>
        <NavbarDetails />

        <Typography variant="h4" gutterBottom>
          Dashboard
        </Typography>

        <Grid container spacing={2} sx={{ mt: 2 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Card>
              <CardContent>
               

                <Button
                  variant="contained"
                  sx={{ mt: 1 }}
                  onClick={() => navigate("/admin/create-seller")}
                >
                  Create Seller
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Card>
              <CardContent>
               
                <Button
                  variant="contained"
                  sx={{ mt: 1 }}
                  onClick={() => navigate("/admin/sellers")}
                >
                  Seller List
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default AdminDashboard;
